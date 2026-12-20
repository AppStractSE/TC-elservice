/** Håller ihop "ROT-avdrag" o.d. på en rad (hårt bindestreck U+2011). */
export const keepTogether = (text?: string) =>
  text?.replace(/\b(ROT|RUT)-/g, "$1\u2011");
