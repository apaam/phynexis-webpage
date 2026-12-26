import React, {type ComponentProps} from 'react';
import MDXComponents from '@theme-original/MDXComponents';

function DocTable(props: ComponentProps<'table'>) {
  return (
    <div className="doc-table-scroll">
      <table {...props} />
    </div>
  );
}

export default {...MDXComponents, table: DocTable};
