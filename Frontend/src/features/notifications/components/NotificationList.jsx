const NotificationList = ({ events }) => {
  if (events.length === 0) {
    return (
      <div className="notifications-empty">
        No notifications yet.
      </div>
    );
  }

  return (
    <div className="notifications-card">
      <h3 className="notifications-list-title">
        Recent Notifications
      </h3>
      <ul className="notifications-list">
        {events.map((event, index) => (
          <li key={index} className="notifications-list-item">
            <code className="notifications-instance-tag">
              [{event.fromInstance}:{event.port}]
            </code>
            <span>{event.message}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NotificationList;