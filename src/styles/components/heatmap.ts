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

import { css, cssCombine, themeVars } from "@lutinglt/gitea-github-theme/core"

const heatmap = css`
  .activity-heatmap-container {
    padding: 12px 20px;
    box-shadow:
      0px 0px 0px 1px ${themeVars.color.secondary.self},
      ${themeVars.github.shadow.resting.small};
    border-radius: 12px;
    #user-heatmap {
      font-size: 12px;
      + .divider:not(.divider-text) {
        border-color: #0000;
        margin: 8px 0px;
      }
      .heatmap-footer {
        color: ${themeVars.color.text.light.num1};
        font-size: 12px;
        padding-left: 26px;
        padding-right: 12px;
      }
      > div {
        /* 避免右移时热力图被裁剪 */
        .heatmap-svg,
        /* 避免图例的边框被裁剪 */
        .heatmap-legend-svg {
          overflow: visible;
        }
        /* 热力图本身和顶部月份像右移 */
        .heatmap-grid,
        .heatmap-month-labels {
          translate: 4px 0;
        }
        .heatmap-grid rect {
          /* 宽度和高度可以用来控制间隔 */
          width: 11px;
          height: 11px;
        }
        /* 覆盖热力图和图例的背景色 */
        .heatmap-legend-svg,
        .heatmap-grid {
          rect {
            /* 圆角 */
            rx: 2.5px;
            ry: 2.5px;
            /* 边框 */
            stroke: ${themeVars.github.contribution.default.borderColor.num0};
            stroke-width: 0.5px;

            &:hover {
              stroke: ${themeVars.color.text.self} !important;
              stroke-width: 1px;
              outline: 0;
            }
            &[style="fill: var(--color-secondary-alpha-60);"] {
              fill: ${themeVars.github.contribution.default.bgColor.num0} !important;
            }
            &[style="fill: var(--color-primary-light-4);"] {
              fill: ${themeVars.github.contribution.default.bgColor.num1} !important;
              stroke: ${themeVars.github.contribution.default.borderColor.num1};
            }
            &[style="fill: var(--color-primary-light-2);"] {
              fill: ${themeVars.github.contribution.default.bgColor.num2} !important;
              stroke: ${themeVars.github.contribution.default.borderColor.num2};
            }
            &[style="fill: var(--color-primary);"] {
              fill: ${themeVars.github.contribution.default.bgColor.num3} !important;
              stroke: ${themeVars.github.contribution.default.borderColor.num3};
            }
            &[style="fill: var(--color-primary-dark-2);"] {
              fill: ${themeVars.github.contribution.default.bgColor.num4} !important;
              stroke: ${themeVars.github.contribution.default.borderColor.num4};
            }
            &[style="fill: var(--color-primary-dark-4);"] {
              fill: ${themeVars.github.themeExtra.contribution.default.bgColor.num5} !important;
              stroke: ${themeVars.github.themeExtra.contribution.default.borderColor.num5};
            }
          }
        }
      }
    }
  }
  /* 小屏幕下缩小方块 */
  @media (max-width: 1279.98px) {
    .activity-heatmap-container #user-heatmap > div .heatmap-grid rect {
      width: 10px;
      height: 10px;
    }
  }
`

// 动态
const activity = css`
  .activity-heatmap-container + .divider:not(.divider-text) {
    border-color: #0000;
  }
  #activity-feed {
    border-radius: 12px;
    box-shadow:
      0px 0px 0px 1px ${themeVars.color.secondary.self},
      ${themeVars.github.shadow.resting.small};
    > .item {
      gap: 12px;
      padding: 16px;
      > .item-leading {
        img {
          width: 24px;
          height: 24px;
          border-radius: 9999px;
        }
      }
      /* 动态的主要内容 */
      > .item-main {
        gap: 8px !important;
        /* 动态的标题 */
        > div:not([class]) {
          display: flex;
          align-items: baseline;
          gap: 6px;
          flex-wrap: wrap;
          > a {
            color: ${themeVars.color.text.self};
            /* 不匹配作者 */
            &:not([title]) {
              /* 尽量只选中仓库名, 不匹配标签和分支 */
              &:not([href*="tag"]):not([href*="branch"]) {
                color: ${themeVars.color.primary.self};
                text-decoration: underline;
              }
            }
          }
          code {
            font-size: 12px;
          }
          relative-time {
            color: ${themeVars.color.text.light.num1};
            font-size: 12px;
          }
        }
        /* 动态的描述 */
        > .tw-flex-col {
          gap: 0px !important;
          > .flex-text-block {
            gap: 8px;
            font-size: 12px;
            color: ${themeVars.color.text.light.num1};
            img {
              width: 16px;
              height: 16px;
              border-radius: 9999px;
            }
            .tw-flex-1 {
              flex: none !important;
            }
            .ui.sha.label {
              padding: 0;
              margin: 0;
              border-radius: 0;
              text-decoration-line: underline !important;
              &:hover {
                background-color: unset;
                color: ${themeVars.color.primary.self};
              }
            }
          }
        }
        > .item-body {
          gap: 4px;
          font-size: 12px;
          color: ${themeVars.color.text.light.num1};
        }
        > a {
          font-size: 12px;
        }
      }
      /* 动态的右侧 svg 图标 */
      .item-trailing {
        align-self: center;
        svg {
          height: 20px;
          width: 20px;
        }
      }
    }
    > .page.buttons {
      border-top: 1px solid ${themeVars.color.secondary.self};
      padding: 12px 0px;
    }
  }
`

export default cssCombine(heatmap, activity)
