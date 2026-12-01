/*!
 * Copyright (c) https://github.com/lutinglt
 *
 * See the NOTICE file distributed with this work for additional
 * information regarding copyright ownership.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import themeConfig from "@lutinglt/gitea-github-theme/themeConfig"
import { giteaGitHubTheme } from "@lutinglt/gitea-github-theme/vite-plugin"
import { defineConfig } from "vite"
import { configDefaults, coverageConfigDefaults } from "vitest/config"

export default defineConfig({
  plugins: [giteaGitHubTheme(themeConfig)],
  test: {
    include: ["**/*.test.ts"],
    exclude: [...configDefaults.exclude, "**/dist/**", "**/assets/**"],
    restoreMocks: true,
    unstubGlobals: true,
    unstubEnvs: true,
    passWithNoTests: true,
    expect: { requireAssertions: true },
    sequence: {
      concurrent: true,
    },
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      // 只统计源码; 默认只报告被测试加载到的文件
      include: ["src/**"],
      exclude: [...coverageConfigDefaults.exclude, "**/*.css.ts"],
    },
  },
})
