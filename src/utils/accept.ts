/** Confere um arquivo contra regras no formato do `accept` do input: ".pdf", "image/*" ou "image/png". */
export const acceptsFile = (file: File, accept: readonly string[]) =>
  accept.some((a) => {
    const rule = a.trim().toLowerCase();
    if (rule.startsWith(".")) return file.name.toLowerCase().endsWith(rule);
    if (rule.endsWith("/*")) return file.type.startsWith(rule.slice(0, -1));
    return file.type === rule;
  });
