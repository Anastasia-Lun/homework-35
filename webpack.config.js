const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { CleanWebpackPlugin } = require("clean-webpack-plugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CssMinimizerWebpackPlugin = require("css-minimizer-webpack-plugin");
const TerserPlugin = require("terser-webpack-plugin");
const { BundleAnalyzerPlugin } = require("webpack-bundle-analyzer");

const IS_DEV = process.env.NODE_ENV === "development";
const IS_PROD = !IS_DEV;

const filename = (ext) =>
  IS_DEV ? `[name].${ext}` : `[name].[contenthash].${ext}`;

const optimization = () => ({
  splitChunks: {
    chunks: "all",
  },
  minimizer: IS_PROD
    ? [new CssMinimizerWebpackPlugin(), new TerserPlugin()]
    : [],
});

const cssLoaders = (extra) => {
  const loaders = [MiniCssExtractPlugin.loader, "css-loader"];
  if (extra) loaders.push(extra);
  return loaders;
};

const jsLoaders = (extraPreset) => {
  const presets = ["@babel/preset-env"];
  if (extraPreset) presets.push(extraPreset);

  return {
    loader: "babel-loader",
    options: {
      presets,
    },
  };
};

module.exports = {
  context: path.resolve(__dirname, "src"),
  mode: IS_DEV ? "development" : "production",
  target: "web",

  entry: {
    main: "./main.js",
    stat: "./statistics.js",
  },

  output: {
    path: path.resolve(__dirname, "dist"),
    filename: `js/${filename("js")}`,
    assetModuleFilename: "assets/[hash][ext][query]",
  },

  resolve: {
    extensions: [".js", ".ts", ".json"],
  },

  optimization: optimization(),

  devServer: {
    port: 4200,
    open: true,
    static: {
      directory: path.resolve(__dirname, "dist"),
    },
  },

  devtool: IS_DEV ? "source-map" : false,

  plugins: [
    new HtmlWebpackPlugin({
      template: "./index.html",
    }),

    new CleanWebpackPlugin(),

    new CopyWebpackPlugin({
      patterns: [
        { from: "assets", to: "assets", noErrorOnMissing: true },
        { from: "favicon.png", to: "favicon.png", noErrorOnMissing: true },
      ],
    }),

    new MiniCssExtractPlugin({
      filename: `css/${filename("css")}`,
    }),

    IS_PROD && new BundleAnalyzerPlugin(),
  ].filter(Boolean),

  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: jsLoaders(),
      },

      {
        test: /\.ts$/,
        exclude: /node_modules/,
        use: jsLoaders("@babel/preset-typescript"),
      },

      {
        test: /\.css$/i,
        use: cssLoaders(),
      },

      {
        test: /\.less$/i,
        use: cssLoaders("less-loader"),
      },

      {
        test: /\.s[ac]ss$/i,
        use: cssLoaders("sass-loader"),
      },

      {
        test: /\.(png|jpg|jpeg|gif|svg|webp|ico)$/i,
        type: "asset/resource",
        generator: {
          filename: "assets/images/[name].[hash][ext]",
        },
      },

      {
        test: /\.(woff|woff2|ttf|eot)$/i,
        type: "asset/resource",
        generator: {
          filename: "assets/fonts/[name].[hash][ext]",
        },
      },
    ],
  },
};
