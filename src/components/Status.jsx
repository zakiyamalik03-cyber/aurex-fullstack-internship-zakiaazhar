// Shows the loading message or the error message (with a Try again button).
function Status({ loading, error, onRetry }) {
  if (loading) {
    return (
      <p className="status" role="status">
        Loading data, please wait...
      </p>
    );
  }

  if (error) {
    return (
      <div className="status error-box" role="alert">
        <p>Could not load the data. {error}</p>
        <button type="button" onClick={onRetry}>Try again</button>
      </div>
    );
  }

  return null;
}

export default Status;
