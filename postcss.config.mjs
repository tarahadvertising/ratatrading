import postcssImport from 'postcss-import';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';
import postcssNesting from 'postcss-nesting';
import postcssCustomProperties from 'postcss-custom-properties';
import postcssPresetEnv from 'postcss-preset-env';
import purgecss from '@fullhuman/postcss-purgecss';
import postcssSimpleVars from 'postcss-simple-vars';
import postcssFlexbugsFixes from 'postcss-flexbugs-fixes';
import postcssShort from 'postcss-short';
import postcssCsso from 'postcss-csso';

const isProduction = process.env.NODE_ENV === 'production';

export default {
  plugins: [
    postcssImport(),
    tailwindcss(),
    autoprefixer(),
    postcssNesting(),
    postcssCustomProperties(),
    postcssSimpleVars(),
    postcssFlexbugsFixes(),
    postcssShort(),

    postcssPresetEnv({
      stage: 1,
      features: {
        'nesting-rules': true,
        'custom-properties': true,
        keyframes: true,
      },
    }),
    isProduction &&
      purgecss({
        content: ['./*.html', './*.js'],
      }),
    isProduction && postcssCsso(),
  ].filter(Boolean),
};
