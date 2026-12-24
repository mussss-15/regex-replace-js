#!/usr/bin/env node
"use strict";

const fs = require("node:fs");

function usage() {
  console.log(`Usage: node regex-replace.js <pattern> <replacement> [file|-] [--flags g]

Perform regex search-and-replace on a file or stdin and write result to stdout.`);
}

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h") || args.length < 2) {
  usage();
  process.exit(args.includes("--help") || args.includes("-h") ? 0 : 1);
}

const [pattern, replacement] = args;
let flags = "g", file = null;
for (let i = 2; i < args.length; i++) {
  if (args[i] === "--flags" && args[i + 1]) flags = args[++i];
  else file = args[i];
}

const regex = new RegExp(pattern, flags);
const text = file && file !== "-" ? fs.readFileSync(file, "utf8") : fs.readFileSync(0, "utf8");
process.stdout.write(text.replace(regex, replacement));
