import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../Api/axios";
import { useTranslation } from "react-i18next";

const GroupLobby = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();

  const [group, setGroup] = useState(null);
  const [count, setCount] = useState(0);

  const userId = Number(localStorage.getItem("userId"));

  const loadLobby = async () => {
    try {
      const res = await api.get(`/group-exam/${id}`);
      const data = res.data;

      setGroup(data);

      const participants = Array.isArray(data.participants)
        ? data.participants
        : [];
      setCount(participants.length);

      // ✅ AUTO REDIRECT AFTER START
      if (data.started === true) {
        navigate(`/group-exams/${id}/start`, { replace: true });
      }
    } catch (e) {
      console.error("Lobby error", e);
    }
  };

  useEffect(() => {
    loadLobby();
    const interval = setInterval(loadLobby, 3000);
    return () => clearInterval(interval);
  }, [id]);

  if (!group) {
    return (
      <div className="p-6">
        {t("group.loadingLobby")}
      </div>
    );
  }

  const isCreator = group.createdBy === userId;

  const startExam = async () => {
    try {
      await api.post(`/group-exam/${id}/start`);
    } catch (e) {
      alert(t("group.onlyHost"));
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-2">
        👥 {t("group.lobbyTitle")}
      </h2>

      <p className="text-gray-600 mb-4">
        {t("group.participantsJoined")} <b>{count}</b>
      </p>

      <p className="mb-4">
        {t("group.inviteCodeLabel")} <b>{group.inviteCode}</b>
      </p>

      {/* HOST ONLY */}
      {isCreator && !group.started && (
        <button
          onClick={startExam}
          className="bg-purple-600 text-white px-6 py-2 rounded"
        >
          {t("group.startExam")}
        </button>
      )}

      {!isCreator && (
        <p className="text-gray-500">
          {t("group.waitingForHost")}
        </p>
      )}
    </div>
  );
};

export default GroupLobby;