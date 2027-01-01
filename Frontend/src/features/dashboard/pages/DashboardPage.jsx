import { useDispatch, useSelector } from "react-redux";
import { runInfraProbe } from "../dashboard.slice";
import { InfraOutput } from "../components/InfraOutput";
import "../styles/dashboard.scss";

const DashboardPage = () => {
  const dispatch = useDispatch();
  const { lastResult, loading } = useSelector((state) => state.dashboard);

  return (
    <section className="dashboard-page">
      <div className="dashboard-panel">
        <h2 className="dashboard-title">DevOps Infrastructure Inspector</h2>
        <div className="dashboard-probes">
          <button
            className="dashboard-probe-btn"
            type="button"
            disabled={loading}
            onClick={() => dispatch(runInfraProbe("/instance"))}
          >
            GET /api/instance
          </button>
          <button
            className="dashboard-probe-btn"
            type="button"
            disabled={loading}
            onClick={() => dispatch(runInfraProbe("/health"))}
          >
            GET /api/health
          </button>
          <button
            className="dashboard-probe-btn"
            type="button"
            disabled={loading}
            onClick={() => dispatch(runInfraProbe("/readiness"))}
          >
            GET /api/readiness
          </button>
          <button
            className="dashboard-probe-btn"
            type="button"
            disabled={loading}
            onClick={() => dispatch(runInfraProbe("/slow?ms=2000"))}
          >
            GET /api/slow (2s delay)
          </button>
          <button
            className="dashboard-probe-btn"
            type="button"
            disabled={loading}
            onClick={() => dispatch(runInfraProbe("/test-error"))}
          >
            GET /api/test-error
          </button>
        </div>
      </div>
      <InfraOutput result={lastResult} loading={loading} />
    </section>
  );
};

export default DashboardPage;
