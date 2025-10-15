import { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const API_URL = "https://localhost:7062/api/taskItems";

  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    finalDeadline: "",
    taskStatus: "Waiting",
  });

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editTask, setEditTask] = useState(null);

  const fetchTasks = async (status = "") => {
    setError(null);
    try {
      const url = status ? `${API_URL}?status=${status}` : API_URL;
      const response = await axios.get(url);
      setTasks(response.data);
    } catch {
      setError("Görevler yüklenirken bir hata oluştu.");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleFilterChange = (e) => {
    const newStatus = e.target.value;
    setSelectedStatus(newStatus);
    fetchTasks(newStatus);
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API_URL, newTask);
      setNewTask({
        title: "",
        description: "",
        finalDeadline: "",
        taskStatus: "Waiting",
      });
      fetchTasks(selectedStatus);
    } catch {
      alert("Görev eklenirken hata oluştu.");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Bu görevi silmek istediğinizden emin misiniz?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchTasks(selectedStatus);
    } catch {
      alert("Görev silinirken hata oluştu.");
    }
  };

  const openEditModal = (task) => {
    setEditTask({ ...task });
    setEditModalOpen(true);
  };

  const handleUpdateTask = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...editTask, id: editTask.id };
      await axios.put(API_URL, payload);
      setEditModalOpen(false);
      fetchTasks(selectedStatus);
    } catch {
      alert("Görev güncellenirken hata oluştu.");
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "success";
      case "waiting":
        return "secondary";
      case "inProgress":
        return "warning";
      default:
        return "light text-dark";
    }
  };

  if (error) return <p className="m-3 text-danger">{error}</p>;

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Görev Yönetimi</h2>

      <div className="mb-3">
        <label className="form-label">Duruma göre filtrele:</label>
        <select
          className="form-select w-auto d-inline-block ms-2"
          value={selectedStatus}
          onChange={handleFilterChange}
        >
          <option value="">Tümü</option>
          <option value="Waiting">Beklemede</option>
          <option value="InProgress">Devam Ediyor</option>
          <option value="Completed">Tamamlandı</option>
        </select>
      </div>

      <form
        onSubmit={handleAddTask}
        className="mb-4 border p-3 rounded bg-light"
      >
        <h5>Yeni Görev Ekle</h5>
        <div className="row mb-2">
          <div className="col">
            <input
              type="text"
              className="form-control"
              placeholder="Başlık"
              value={newTask.title}
              onChange={(e) =>
                setNewTask({ ...newTask, title: e.target.value })
              }
              required
            />
          </div>
          <div className="col">
            <input
              type="datetime-local"
              className="form-control"
              value={newTask.finalDeadline}
              onChange={(e) =>
                setNewTask({ ...newTask, finalDeadline: e.target.value })
              }
              required
            />
          </div>
        </div>
        <textarea
          className="form-control mb-2"
          rows="2"
          placeholder="Açıklama"
          value={newTask.description}
          onChange={(e) =>
            setNewTask({ ...newTask, description: e.target.value })
          }
          required
        ></textarea>
        <select
          className="form-select w-auto d-inline-block"
          value={newTask.taskStatus}
          onChange={(e) =>
            setNewTask({ ...newTask, taskStatus: e.target.value })
          }
        >
          <option value="Waiting">Beklemede</option>
          <option value="InProgress">Devam Ediyor</option>
          <option value="Completed">Tamamlandı</option>
        </select>
        <button type="submit" className="btn btn-primary ms-2">
          Ekle
        </button>
      </form>

      <table className="table table-bordered align-middle">
        <thead className="table-light">
          <tr>
            <th>Başlık</th>
            <th>Açıklama</th>
            <th>Durum</th>
            <th>Bitiş Tarihi</th>
            <th>İşlemler</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((t) => (
            <tr
              key={t.id}
              style={{
                backgroundColor: t.isDeleted ? "#ffcccc" : "inherit",
                opacity: t.isDeleted ? 0.7 : 1,
              }}
            >
              <td>{t.title}</td>
              <td>{t.description}</td>
              <td>
                <span
                  className={`badge bg-${getStatusColor(
                    t.taskStatus
                  )}`}
                >
                  {t.taskStatus}
                </span>
              </td>
              <td>
                {new Date(t.finalDeadline).toLocaleString("tr-TR", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </td>
              <td>
                {!t.isDeleted && (
                  <>
                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() => openEditModal(t)}
                    >
                      Düzenle
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(t.id)}
                    >
                      Sil
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editModalOpen && (
        <div
          className="modal fade show"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Görev Düzenle</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setEditModalOpen(false)}
                ></button>
              </div>
              <form onSubmit={handleUpdateTask}>
                <div className="modal-body">
                  <input
                    type="text"
                    className="form-control mb-2"
                    value={editTask.title}
                    onChange={(e) =>
                      setEditTask({ ...editTask, title: e.target.value })
                    }
                    required
                  />
                  <textarea
                    className="form-control mb-2"
                    rows="2"
                    value={editTask.description}
                    onChange={(e) =>
                      setEditTask({ ...editTask, description: e.target.value })
                    }
                    required
                  ></textarea>
                  <input
                    type="datetime-local"
                    className="form-control mb-2"
                    value={
                      editTask.finalDeadline
                        ? editTask.finalDeadline.slice(0, 16)
                        : ""
                    }
                    onChange={(e) =>
                      setEditTask({
                        ...editTask,
                        finalDeadline: e.target.value,
                      })
                    }
                  />
                  <select
                    className="form-select"
                    value={editTask.taskStatus}
                    onChange={(e) =>
                      setEditTask({ ...editTask, taskStatus: e.target.value })
                    }
                  >
                    <option value="Waiting">Beklemede</option>
                    <option value="InProgress">Devam Ediyor</option>
                    <option value="Completed">Tamamlandı</option>
                  </select>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setEditModalOpen(false)}
                  >
                    Kapat
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Kaydet
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
