// MongoDB documents use string ObjectIds. Older call sites passed numeric ids;
// coerce everything to a string so Prisma lookups stay consistent.
function asId(id) {
  if (id == null) return id;
  return String(id);
}

module.exports = { asId };
