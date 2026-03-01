import { useEffect, useState } from "react";
import api from "../Api/axios";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const GroupExamList = () => {
  const { t } = useTranslation();
  const [groups, setGroups] = useState([]);
  const [topicId, setTopicId] = useState("");
  const [inviteCode, setInviteCode] = useState("");
  const navigate = useNavigate();

  // 🔹 LOAD ONLY MY CREATED GROUPS
  const loadMyGroups = async () => {
    const res = await api.get("/group-exam/my-groups");
    setGroups(res.data);
  };

  useEffect(() => {
    loadMyGroups();
  }, []);

  const createGroup = async () => {
    await api.post(`/group-exam/create?topicId=${topicId}`);
    loadMyGroups();
  };

  const joinGroup = async () => {
    const res = await api.post(`/group-exam/join/${inviteCode}`);
    navigate(`/group-exams/${res.data.id}`);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">
        👥 {t("group.myGroups")}
      </h2>

      {/* CREATE */}
      <div className="flex gap-2 mb-4">
        <input
          placeholder={t("group.topicId")}
          value={topicId}
          onChange={e => setTopicId(e.target.value)}
          className="border p-2 rounded w-32"
        />
        <button
          onClick={createGroup}
          className="bg-blue-600 text-white px-4 rounded"
        >
          {t("group.create")}
        </button>
      </div>

      {/* JOIN */}
      <div className="flex gap-2 mb-6">
        <input
          placeholder={t("group.inviteCode")}
          value={inviteCode}
          onChange={e => setInviteCode(e.target.value)}
          className="border p-2 rounded w-40"
        />
        <button
          onClick={joinGroup}
          className="bg-green-600 text-white px-4 rounded"
        >
          {t("group.join")}
        </button>
      </div>

      {/* MY GROUPS */}
      {groups.length === 0 && (
        <p className="text-gray-500">
          {t("group.noGroups")}
        </p>
      )}

      {groups.map(g => (
        <div
          key={g.id}
          onClick={() => navigate(`/group-exams/${g.id}`)}
          className="border p-3 rounded mb-2 cursor-pointer hover:bg-gray-50"
        >
          <p>
            <b>{t("group.invite")}:</b> {g.inviteCode}
          </p>
          <p>
            <b>{t("group.status")}:</b>{" "}
            {g.started ? t("group.started") : t("group.waiting")}
          </p>
        </div>
      ))}
    </div>
  );
};

export default GroupExamList;