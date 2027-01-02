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

import { css, cssCombine, otherThemeVars, themeVars } from "@lutinglt/gitea-github-theme/core"
import { animation, animationDown, animationUp } from "@lutinglt/gitea-github-theme/styles/common"

// 一些界面内的提示框, 比如克隆按钮, PR信息, Runner信息 等
const tippyBox = css`
  .tippy-box {
    margin-top: -3px;
    border-radius: ${otherThemeVars.border.radius};
    overflow: hidden;
    ${animationDown};
    &[data-placement*="top"] {
      ${animationUp};
    }
    /* PR 提示框 */
    &[role="dialog"] {
      /* animation-duration: 80ms; */
    }
    /* 克隆菜单和PR提示框为 default */
    &[data-theme="default"],
    /* 带标题的提示框 (Runner信息) */
    &[data-theme="box-with-header"] {
      border: unset;
      box-shadow: ${themeVars.github.shadow.floating.small};
    }
    &[data-theme="default"],
    &[data-theme="menu"] {
      border-radius: 12px;
    }
    &[data-theme="box-with-header"] {
      .tippy-content {
        background-color: ${themeVars.color.menu};
        .ui.attached.header {
          background-color: ${themeVars.color.body};
        }
      }
    }
    /* 差异对比中文件路径行右侧的三个点菜单等很多弹出菜单 */
    &[data-theme="menu"] {
      border: none;
      box-shadow: ${themeVars.github.shadow.floating.small};
      .tippy-content {
        padding: 8px;
        /* emoji 菜单 */
        &:has(.item.emoji) {
          padding: 4px;
          .reaction-picker {
            padding: 0;
          }
        }
        .item {
          border-radius: ${otherThemeVars.border.radius};
          padding: 6px 8px;
          &.emoji {
            font-size: 14px;
            &:hover {
              background-color: ${themeVars.github.bgColor.accent.emphasis};
            }
          }
          &:hover {
            background-color: ${themeVars.github.control.transparent.bgColor.hover};
            box-shadow: inset 0 0 0 1px ${themeVars.github.control.transparent.borderColor.active};
          }
        }
      }
    }
    /* 专门用于提示信息的提示框, 比如提交的具体时间, 任务状态等 */
    &[data-theme="tooltip"] {
      ${animation};
      .tippy-content {
        font-size: 12px;
        font-weight: 400;
        padding: 4px 8px;
      }
    }
  }
`

export default cssCombine(tippyBox)
