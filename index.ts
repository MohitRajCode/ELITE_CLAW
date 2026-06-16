#!/usr/bin/env bun

import { Command } from "commander";

import {wakeup} from "./tui/wakeup";

const program = new Command();

program
  .name("elite-claw")
  .description("A powerful MCP agent that eases tasks")
  .version("1.0.0");

program
  .command("wake-up")
  .description("Wake up Elite Claw")
  .action(async () => {
    await wakeup();
  });
program.parse();