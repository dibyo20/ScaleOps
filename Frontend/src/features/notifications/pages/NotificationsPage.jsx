import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import {
  addNotification,
  setConnectedInstance,
  setConnecting,
  setConnectionError,
  setDisconnected,
} from "../notifications.slice";
import {
  connectNotificationsSocket,
  disconnectNotificationsSocket,
  emitPingNotification,
} from "../notifications.socket";
import NotificationList from "../components/NotificationList";
import {
  MagneticButton,
  SkeletonHandoff,
} from "../../../shared/ui/LiquidPrimitives";
import "../styles/notifications.scss";

const NotificationsPage = () => {
  const dispatch = useDispatch();
  const { status, connectedTo, connectionError, events } = useSelector(
    (state) => state.notifications,
  );

  useEffect(() => {
    dispatch(setConnecting());
    connectNotificationsSocket({
      onWelcome: (welcome) => dispatch(setConnectedInstance(welcome.instance)),
      onNotification: (notification) => dispatch(addNotification(notification)),
      onDisconnect: () => dispatch(setDisconnected()),
      onError: (error) =>
        dispatch(setConnectionError(error.message || "Unable to connect")),
    });

    return disconnectNotificationsSocket;
  }, [dispatch]);

  function handleSendPing() {
    emitPingNotification(
      `Broadcast test at ${new Date().toLocaleTimeString()}`,
    );
  }

  return (
    <section className="notifications-page">
      <div className="notifications-card">
        <div className="notifications-header">
          <div>
            <p className="notifications-eyebrow">WEBSOCKET STREAM</p>
            <h2 className="notifications-title">
              Real-Time Socket.IO Notifications
            </h2>
          </div>

          <div className="notifications-badges">
            <span className="notifications-status-pill">
              <span
                className={`notifications-status-dot ${
                  status === "connected"
                    ? "notifications-status-dot--connected"
                    : status === "connecting"
                      ? "notifications-status-dot--connecting"
                      : ""
                }`}
              />
              <span>{status}</span>
            </span>

            {status === "connected" && (
              <span className="notifications-instance-pill">
                Instance: <strong>{connectedTo}</strong>
              </span>
            )}
          </div>
        </div>

        <div className="notifications-actions">
          <MagneticButton
            type="button"
            onClick={handleSendPing}
            disabled={status !== "connected"}
            className="notifications-ping-btn"
          >
            Send Broadcast Ping
          </MagneticButton>
        </div>

        {connectionError && (
          <p role="alert" className="notifications-error">
            Connection failed: {connectionError}
          </p>
        )}
      </div>

      <SkeletonHandoff
        loading={status === "connecting"}
        skeleton={
          <div className="notifications-skeleton">
            <Skeleton height={16} width={160} />
            <Skeleton height={40} />
            <Skeleton height={40} />
          </div>
        }
      >
        <NotificationList events={events} />
      </SkeletonHandoff>
    </section>
  );
};

export default NotificationsPage;
