module.exports = {
  root: true,
  ignorePatterns: ["**/*"],
  overrides: [
    {
      files: ["*.ts"],
      parserOptions: { project: ["tsconfig.json"], tsconfigRootDir: __dirname, sourceType: "module" },
      extends: [
        "plugin:@angular-eslint/recommended",
        "plugin:@angular-eslint/template/process-inline-templates",
        "plugin:prettier/recommended"
      ],
      rules: {
        "@angular-eslint/prefer-standalone": "error"
      }
    },
    {
      files: ["*.html"],
      extends: ["plugin:@angular-eslint/template/recommended"],
      rules: {}
    }
  ]
};
