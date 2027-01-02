require('dotenv').config();
const fs = require('fs');
const path = require('path');
const http = require('http');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');

const authRoutes = require('./routes/auth.routes');
const productRoutes = require('./routes/product.routes');
const orderRoutes = require('./routes/order.routes');
const adminRoutes = require('./routes/admin.routes');
const paymentRoutes = require('./routes/payment.routes');
const bannerRoutes = require('./routes/banner.routes');
const riderRoutes = require('./routes/rider.routes');
const adminRiderRoutes = require('./routes/adminRider.routes');
const vendorRoutes = require('./routes/vendor.routes');
const walletRoutes = require('./routes/wallet.routes');
const paymentSettingsRoutes = require('./routes/paymentSettings.routes');
const cryptoRoutes = require('./routes/crypto.routes');
const deliveryBoyRoutes = require('./routes/deliveryBoyRoutes');
const payoutRoutes = require('./routes/payout.routes');
const platformSettingsRoutes = require('./routes/platformSettings.routes');
const thirdPartyOrderRoutes = require('./routes/thirdPartyOrder.routes');
const vendorImportRoutes = require('./routes/vendorimport.routes');
const reviewRoutes = require('./routes/review.routes');
const aliexpressRoutes = require('./routes/aliexpress.routes');
const supplierRoutes = require('./routes/supplier.routes');
const courierRoutes = require('./routes/courier.routes');
const supportRoutes = require('./routes/support.routes');
const novaRoutes = require('./routes/nova.routes');
const adminNovaRoutes = require('./routes/adminNova.routes');
const agentRoutes = require('./routes/agent.routes');
const partnerRoutes = require('./routes/partner.routes');
const transactionRoutes = require('./routes/transaction.routes');
const platformOpsRoutes = require('./routes/platformOps.routes');
const auraEcosystemRoutes = require('./routes/auraEcosystem.routes');
const whatsappRoutes = require('./routes/whatsapp.routes');
const adsenseRoutes = require('./routes/adsense.routes');
const fiatEscrowRoutes = require('./routes/fiatEscrow.routes');
const auraModelsRoutes = require('./routes/auraModels.routes');
const { auraStudioRouter, hydrateAuraStudioStore, bindAuraStudioSocket } = require('./auraStudio');
const { startAuraQueueWorker } = require('./services/auraJobQueue');

const { errorHandler, notFound } = require('./middleware/error.middleware');
const { getAllowedOrigins, initRealtime } = require('./realtime');

const app = express();

// Required behind Render reverse proxy so rate limiting and client IPs work accurately
app.set('trust proxy', 1);

const allowedOrigins = getAllowedOrigins();

app.use(helmet({ contentSecurityPolicy: false, crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(
  cors({
    origin: allowedOrigins.length ? allowedOrigins : true,
    credentials: true,
  })
);
app.use(express.json({ limit: process.env.JSON_BODY_LIMIT || '100mb' }));
app.use(cookieParser());
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

const generalLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: Number(process.env.RATE_LIMIT_MAX || 50000) });
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: Number(process.env.AUTH_RATE_LIMIT_MAX || 250000) });
app.use(generalLimiter);

app.get('/', (req, res) => {
  res.json({ message: 'Delicious Sheri API is running successfully' });
});
app.get('/api/health', (req, res) => res.json({ ok: true, service: 'delicious-sheri-api' }));

app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', authLimiter, adminRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/banners', bannerRoutes);
app.use('/api/admin/banners', bannerRoutes);
app.use('/api/riders', riderRoutes);
app.use('/api/admin/riders', authLimiter, adminRiderRoutes);
app.use('/api/admin/vendors', authLimiter, vendorRoutes);
app.use('/api/wallet', walletRoutes);
app.use('/api/payment-settings', paymentSettingsRoutes);
app.use('/api/crypto', cryptoRoutes);
app.use('/api/admin/payouts', authLimiter, payoutRoutes);
app.use('/api/admin/settings', authLimiter, platformSettingsRoutes);
app.use('/api/third-party-orders', thirdPartyOrderRoutes);
app.use('/api/admin/vendor-import', authLimiter, vendorImportRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/aliexpress', aliexpressRoutes);
app.use('/api/suppliers', supplierRoutes);
app.use('/api/admin/suppliers', supplierRoutes);
app.use('/api/couriers', courierRoutes);
app.use('/api/shipping', courierRoutes);
app.use('/api/support', supportRoutes);
app.use('/api/delivery-boy', deliveryBoyRoutes);
app.use('/api/vendor', vendorRoutes);
app.use('/api/vendor-import', vendorImportRoutes);
app.use('/api/nova', novaRoutes);
app.use('/api/admin/nova', authLimiter, adminNovaRoutes);
app.use('/api/agent', agentRoutes);
app.use('/api/partners', authLimiter, partnerRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/admin/ops', authLimiter, platformOpsRoutes);
app.use('/api/aura-ecosystem', authLimiter, auraEcosystemRoutes);
app.use('/api/whatsapp', authLimiter, whatsappRoutes);
app.use('/api/admin/adsense', authLimiter, adsenseRoutes);
app.use('/api/adsense', authLimiter, adsenseRoutes);
app.use('/api/fiat-trade', authLimiter, fiatEscrowRoutes);
app.use('/api/admin/aura-models', authLimiter, auraModelsRoutes);
app.use('/api/aura-studio', authLimiter, auraStudioRouter);
app.use('/api/aura-ai', authLimiter, auraStudioRouter);

// Serve live Aura AI.com PWA at canonical /aura-ai/ (and keep /aura-studio/ seamlessly working)
const auraStudioPublicDir = path.join(__dirname, '..', 'public', 'aura-studio');
if (fs.existsSync(auraStudioPublicDir)) {
  app.use('/aura-ai', (req, res, next) => {
    if (req.originalUrl === '/aura-ai') return res.redirect(301, '/aura-ai/');
    return next();
  });
  app.use('/aura-ai', express.static(auraStudioPublicDir));
  app.get('/aura-ai/*', (req, res) => {
    res.sendFile(path.join(auraStudioPublicDir, 'index.html'));
  });

  app.use('/aura-studio', (req, res, next) => {
    if (req.originalUrl === '/aura-studio') return res.redirect(301, '/aura-ai/');
    return next();
  });
  app.use('/aura-studio', express.static(auraStudioPublicDir));
  app.get('/aura-studio/*', (req, res) => {
    res.sendFile(path.join(auraStudioPublicDir, 'index.html'));
  });
}

app.use(notFound);
app.use(errorHandler);

const httpServer = http.createServer(app);
const io = initRealtime(httpServer);
bindAuraStudioSocket(io);

const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => {
  console.log(`Delicious Sheri API + realtime running on port ${PORT}`);
  try {
    const { getTreasuryPayoutStatus } = require('./services/nvxOnChainPayout');
    const st = getTreasuryPayoutStatus();
    console.log(
      `[NVX Payout Engine] armed=${st.armed} | keyStatus=${st.keyValidationStatus} | keyEnv=${st.keyEnvNameMatched || 'none'} | chainId=${st.chainId} | rpc=${st.rpcUrl} | contract=${st.contractAddress || 'unset'} | treasury=${st.treasuryAddress || 'unset'}`
    );
  } catch {
    // non-fatal startup log
  }
  startAuraQueueWorker();
  void hydrateAuraStudioStore();
});

module.exports = app;