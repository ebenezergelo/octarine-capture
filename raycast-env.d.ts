/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** Workspace Paths - Comma or newline separated vault root paths */
  "workspacePaths"?: string
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `quick-thought` command */
  export type QuickThought = ExtensionPreferences & {}
  /** Preferences accessible in the `task-manager` command */
  export type TaskManager = ExtensionPreferences & {}
  /** Preferences accessible in the `select-workspace` command */
  export type SelectWorkspace = ExtensionPreferences & {}
}

declare namespace Arguments {
  /** Arguments passed to the `quick-thought` command */
  export type QuickThought = {}
  /** Arguments passed to the `task-manager` command */
  export type TaskManager = {}
  /** Arguments passed to the `select-workspace` command */
  export type SelectWorkspace = {}
}

