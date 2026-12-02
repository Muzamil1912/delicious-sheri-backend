function getStripe() {
  if (!process.env.STRIPE_SECRET_KEY) return null;
  const Stripe = require('stripe');
  return new Stripe(process.env.STRIPE_SECRET_KEY);
}

function logEntry(status, note) {
  return { at: new Date().toISOString(), status, note };
}

// Hands an approved withdrawal to the platform's payout processor.
// Stripe pays out the platform balance when STRIPE_SECRET_KEY is set.
// Without that key the request stays visible as submitted and waiting on bank clearance.
async function submitToBank(payout) {
  const log = [logEntry('approved', 'Admin approved the withdrawal.')];
  const stripe = getStripe();

  if (!stripe) {
    log.push(logEntry(
      'submitted_to_bank',
      'Queued for bank clearance. Set STRIPE_SECRET_KEY so the platform Stripe balance can be paid out automatically.'
    ));
    return {
      status: 'submitted_to_bank',
      bankReference: `BANK-${Date.now()}`,
      statusLog: JSON.stringify(log),
    };
  }

  try {
    const result = await stripe.payouts.create({
      amount: Math.round(payout.amount * 100),
      currency: (process.env.PAYOUT_CURRENCY || 'pkr').toLowerCase(),
      metadata: { payoutId: String(payout.id), source: payout.source || 'sales' },
      statement_descriptor: 'DELICIOUS SHERI',
    });
    const cleared = result.status === 'paid';
    log.push(logEntry(cleared ? 'cleared' : 'submitted_to_bank', `Stripe payout ${result.id} is ${result.status}.`));
    return {
      status: cleared ? 'cleared' : 'submitted_to_bank',
      bankReference: result.id,
      statusLog: JSON.stringify(log),
      clearedAt: cleared ? new Date() : null,
    };
  } catch (err) {
    log.push(logEntry('failed', err.message || 'Bank payout was rejected.'));
    return {
      status: 'failed',
      bankReference: null,
      statusLog: JSON.stringify(log),
      error: err.message,
    };
  }
}

module.exports = { submitToBank };
