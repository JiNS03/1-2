/** 페이지 제목 + 설명 + 오른쪽 동작 버튼 */
export const PageHeader = ({ title, description, actions }) => (
  <div className="page-header">
    <div>
      <h1 className="page-header__title">{title}</h1>
      {description && <p className="page-header__desc">{description}</p>}
    </div>
    {actions && <div className="page-header__actions">{actions}</div>}
  </div>
);
