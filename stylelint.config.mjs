export default {
    plugins: ['@stylistic/stylelint-plugin'],
    extends: [
        'stylelint-config-standard-scss',
        'stylelint-config-standard-vue/scss',
        'stylelint-config-idiomatic-order',
        'stylelint-config-css-modules',
    ],
    // https://stylelint.io/user-guide/configuration
    rules: {
        // v6 reads SCSS (files and <style lang="scss"> blocks) under its own scss/ namespace
        '@stylistic/indentation': 4,
        '@stylistic/scss/indentation': 4,
        // Replace .editorconfig: LF line endings, no BOM, no trailing spaces, final newline
        '@stylistic/linebreaks': 'unix',
        '@stylistic/unicode-bom': 'never',
        '@stylistic/no-eol-whitespace': true,
        '@stylistic/no-missing-end-of-source-newline': true,
        '@stylistic/scss/linebreaks': 'unix',
        '@stylistic/scss/unicode-bom': 'never',
        '@stylistic/scss/no-eol-whitespace': true,
        '@stylistic/scss/no-missing-end-of-source-newline': true,
        'at-rule-no-unknown': null,
        // BEM like selector
        'selector-class-pattern': '^[a-z]([-]?[a-z0-9]+)*(__[a-z0-9]([-]?[a-z0-9]+)*)*(--[a-z0-9]([-]?[a-z0-9]+)*)?$',
        'scss/function-no-unknown': [
            true,
            {
                ignoreFunctions: [
                    'get-fluid-formatted-values',
                    'fluid',
                    'px-to-rem',
                    'ease',
                ],
            }, // use custom functions
        ],
        'scss/comment-no-empty': null,
        'declaration-block-no-redundant-longhand-properties': null, // keep transition-* longhand split (auto-merge into shorthand breaks calc()/custom functions like ease())
    },
    defaultSeverity: 'warning',
    ignoreFiles: ['./dist/**/*.css', '.agents/**', '.claude/**', 'backup/**'],
}
