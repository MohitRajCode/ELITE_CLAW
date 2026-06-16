#!/usr/bin/env bun
import figlet from "figlet";
import {select} from "@clack/prompts";

export async function wakeup() {
    console.clear();
      const banner = figlet.textSync("Elite Claw", {
    horizontalLayout: "default",
  });
  console.log(banner);
const mode = await select({
    message: "Which mode you want to proceed with?",
    options: [
      {
        value: "cli",
        label: "CLI",
      },
      {
        value: "telegram",
        label: "Telegram",
      },
      {
        value: "EXIT",
        label: "Exit",
      }
    ],
    

  });

  if( mode === "EXIT") {
    console.log("Goodbye!");
    process.exit(0);
  }




  console.log(`Selected mode: ${String(mode)}`);

}
