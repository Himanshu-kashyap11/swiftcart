import { Link } from 'react-router-dom';
import EmptyState from '../components/common/EmptyState';

const NotFoundPage = () => (
  <div className="page-shell">
    <EmptyState
      title="This page does not exist"
      description="The route you requested is not part of the current CRA storefront. Use the links below to get back on track."
      action={
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="button-primary">
            Go home
          </Link>
          <Link to="/products" className="button-secondary">
            Browse products
          </Link>
        </div>
      }
    />
  </div>
);

export default NotFoundPage;
