export function InfraOutput({ result, loading }) {
  if (loading) {
    return <div className="infra-output-loading">Probing endpoint...</div>;
  }
  if (!result) {
    return null;
  }

  return <pre className="infra-output-pre">{JSON.stringify(result, null, 2)}</pre>;
}
