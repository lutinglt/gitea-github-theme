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
import { basicButtonStyle, underlineNavActiveItemAfterStyle } from "@lutinglt/gitea-github-theme/styles/common"

const secondaryMenu = css`
  /* 二级菜单, 比如 Issue/PR/Actions 的筛选菜单 */
  .ui.secondary.menu {
    .item {
      padding: 0px 12px;
      height: 32px;
      font-weight: 500;
      &.active,
      &:first-child {
        border-radius: ${otherThemeVars.border.radius};
      }
    }
    a.item:hover {
      background: ${themeVars.github.control.transparent.bgColor.hover};
    }
  }
  /* 二级导航栏, 比如仓库的导航栏, 仓库列表的导航栏, 探索的类型导航栏 */
  .ui.secondary.pointing.menu {
    .overflow-menu-items {
      gap: 4px;
      .item {
        padding: 5px 8px !important;
        margin: 8px 0 !important;
      }
    }
    .item {
      min-height: 32px;
      font-weight: 400; /* 二级导航栏不需要加粗 */
    }
    .active.item,
    .dropdown.item,
    .link.item,
    a.item {
      border-radius: ${otherThemeVars.border.radius};
      color: ${themeVars.color.text.self};
    }
    .active.item {
      /* 取消激活时的下划线, 需要为透明, 保持间距 */
      border-color: #ffffff00;
      /* 模仿 github 的下划线 */
      span:after {
        ${underlineNavActiveItemAfterStyle}
        margin-bottom: -9px;
        z-index: 1;
      }
    }
  }
  /* 修复仓库页面下的二级导航栏的下划线因浏览器 BUG 导致显示的异常问题(导致下划线和分割线重叠变粗) */
  .page-content.repository .ui.secondary.pointing.menu {
    border-bottom: none !important;
  }
`

// 小型的一般带搜索框和下拉菜单按钮的二级菜单栏
// 例: 探索页面搜索框和筛选菜单/排序菜单, 关注/用户/组织仓库的搜索栏和筛选菜单/排序菜单
const secondaryFormMenu = css`
  .ui.secondary.menu > .ui.form,
  .ui.form + .ui.secondary.menu {
    /* 下拉菜单按钮 */
    .ui.dropdown.item {
      ${basicButtonStyle}
    }
    /* 搜索框 */
    input[type="search"] {
      background: unset;
    }
  }
  /* Gitea 狗屎 UI 布局, 一个东西三个 HTML 结构 */
  .ui.secondary.menu > .ui.form + .ui.dropdown.item {
    ${basicButtonStyle}
  }
  /* 服了, 你赢了 */
  .ui.form {
    > .ui.secondary.menu > .ui.dropdown.item {
      ${basicButtonStyle}
    }
    /* 搜索框 */
    input[type="search"] {
      background: unset;
    }
  }
`

// 修复 Gitea 28.0.0 引入的多余右边距
const fixSecondaryFilterMenu = css`
  .ui.ui.secondary.filter.menu {
    .item > .svg {
      margin-right: 0;
    }
  }
`

export default cssCombine(secondaryMenu, secondaryFormMenu, fixSecondaryFilterMenu)
