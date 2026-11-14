import React, {type ReactNode} from 'react';
import Content from '@theme-original/DocItem/Content';
import type ContentType from '@theme/DocItem/Content';
import type {WrapperProps} from '@docusaurus/types';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useLocation} from '@docusaurus/router';

type Props = WrapperProps<typeof ContentType>;

export default function ContentWrapper(props: Props): ReactNode {
  const {i18n} = useDocusaurusContext();
  const {pathname} = useLocation();
  const isChineseDraft =
    pathname.includes('/docs/manual/discrete-to-continuum/') ||
    pathname.includes('/docs/manual/particle-models/');
  const showNotice = i18n.currentLocale === 'zh' && !isChineseDraft;

  return (
    <>
      {showNotice ? (
        <div className="doc-i18n-notice" role="note">
          文档正文以英文为主；界面与产品状态页已提供中文，人工整理的发布记录为中文。两篇理论草稿为中文。
        </div>
      ) : null}
      <Content {...props} />
    </>
  );
}
