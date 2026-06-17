#!/usr/bin/env node
import { Command } from "commander"
import { initCommand } from "./commands/init"
import { addCommand } from "./commands/add"
import { diffCommand } from "./commands/diff"

const program = new Command()

program.name("polyui").description("PolyUI CLI — add components, init projects, diff upgrades").version("0.0.1")

program.addCommand(initCommand)
program.addCommand(addCommand)
program.addCommand(diffCommand)

program.parse()
