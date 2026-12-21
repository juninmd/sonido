export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "type-enum": [
      2,
      "always",
      ["build", "chore", "ci", "docs", "feat", "fix", "merge", "perf", "refactor", "revert", "style", "test"],
    ],
    "subject-case": [2, "never", ["start-case", "pascal-case", "upper-case"]],
    // Permite descricoes detalhadas em uma linha sem fragmentar o body.
    "body-max-line-length": [2, "always", 200],
  },
};
