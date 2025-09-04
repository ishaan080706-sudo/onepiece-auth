/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      // uncomment if you want to use border-3 again
      // borderWidth: { 3: "3px" },
    },
  },
  safelist: [
    // text colors used by themes
    "text-red-500","text-green-400","text-orange-400","text-yellow-400",
    "text-blue-300","text-pink-400","text-purple-400","text-cyan-400",
    "text-gray-300","text-blue-400","text-red-400",
    // bg colors that may be created via replace('text-','bg-')
    "bg-red-500","bg-green-500","bg-blue-500","bg-yellow-500","bg-orange-500",
    "bg-pink-500","bg-purple-500","bg-cyan-500","bg-gray-700",
    // gradient utilities (to be safe)
    "bg-gradient-to-br","bg-gradient-to-r",
    "from-yellow-300","from-red-500","from-emerald-300","from-blue-200",
    "from-green-200","from-gray-800","from-pink-200","from-purple-300",
    "from-cyan-300","from-gray-700","from-blue-300","from-red-300","from-orange-300",
    "to-red-400","to-yellow-500","to-emerald-600","to-orange-300","to-green-500",
    "to-blue-400","to-blue-500","to-indigo-400","to-purple-500","to-teal-400",
    "to-gray-500","to-red-500",
  ],
  plugins: [],
};
