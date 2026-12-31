const path = require("node:path");
const MinimizerPlugin = require("minimizer-webpack-plugin");

/**
 * Source maps are only emitted in development: in production they would be
 * served publicly from dist/. Terser is set explicitly because webpack 5.114
 * replaced it with its own, still changing minifier.
 */
module.exports = (env, argv) => ({
    devtool: argv.mode === "production" ? false : "source-map",
    entry: {
        main: "./src/script/main.js",
    },
    output: {
        filename: "main.js",
        path: path.resolve(__dirname, "dist"),
        clean: true,
    },
    optimization: {
        minimizer: [
            new MinimizerPlugin({
                minify: {
                    implementation: MinimizerPlugin.terserMinify,
                    options: { compress: { passes: 2 } },
                },
            }),
        ],
    },
});
