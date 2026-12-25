export const email = import.meta.env.VITE_MY_EMAIL || "dnyanu0506@gmail.com";
const phone = import.meta.env.VITE_PHONE_NO;

export const profiles = [
  ["GitHub", import.meta.env.VITE_GITHUB_URL || "https://github.com/Dnyaneshwar-dnyanu"],
  ["LinkedIn", import.meta.env.VITE_LINKEDIN_URL || "https://www.linkedin.com/in/dnyaneshwar-bhajantri-bb30832bb/"],
  ["LeetCode", "https://leetcode.com/u/Dnyaneshwar_0506/"],
  ["HackerRank", "https://www.hackerrank.com/profile/dnyaneshwarbhaj1"],
  ...(phone ? [["WhatsApp", "https://wa.me/" + phone]] : []),
];
