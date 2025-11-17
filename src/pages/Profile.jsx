import React, { useState, useEffect } from "react";
import axios from "axios";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // Состояния для подсказки
  const [hintAnswer, setHintAnswer] = useState("");
  const [hintStatus, setHintStatus] = useState(""); // 'correct', 'wrong', 'waiting'
  const [attempts, setAttempts] = useState(3);
  const [showHint, setShowHint] = useState(false);
  const [timer, setTimer] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axios.get("/api/users/profile");
      setUser(response.data);
      setFormData({
        firstName: response.data.firstName,
        lastName: response.data.lastName,
        phone: response.data.phone || "",
      });
    } catch (error) {
      console.error("Error fetching profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const response = await axios.put("/api/users/profile", formData);
      setUser(response.data);
      setMessage("Профиль успешно обновлен!");
    } catch (error) {
      setMessage("Ошибка при обновлении профиля");
    } finally {
      setSaving(false);
    }
  };

  // Обработчик изменения ответа на подсказку
  const handleHintChange = (e) => {
    const value = e.target.value;
    setHintAnswer(value);

    // Сбрасываем предыдущий таймер
    if (timer) {
      clearTimeout(timer);
    }

    // Проверяем минимальную длину
    if (value.length < 5) {
      setHintStatus("waiting");
      return;
    }

    // Устанавливаем новый таймер на 2.5 секунды
    const newTimer = setTimeout(() => {
      validateHintAnswer(value);
    }, 2500);

    setTimer(newTimer);
  };

  // Проверка ответа на подсказку
  const validateHintAnswer = (answer) => {
    const correctAnswer = "ManasKhan";

    if (answer === correctAnswer) {
      setHintStatus("correct");
      setShowHint(true);

      // Скрываем подсказку через 5 секунд
      setTimeout(() => {
        setShowHint(false);
        setHintStatus("");
        setHintAnswer("");
      }, 5000);
    } else {
      setHintStatus("wrong");
      const newAttempts = attempts - 1;
      setAttempts(newAttempts);

      if (newAttempts === 0) {
        // Блокируем поле после 3 попыток
        setTimeout(() => {
          setHintStatus("");
          setHintAnswer("");
          setAttempts(3);
        }, 2000);
      }
    }
  };

  // Получение стилей для поля подсказки
  const getHintInputStyle = () => {
    switch (hintStatus) {
      case "correct":
        return {
          borderColor: "#28a745",
          backgroundColor: "#f8fff9",
          color: "#28a745",
        };
      case "wrong":
        return {
          borderColor: "#dc3545",
          backgroundColor: "#fff8f8",
          color: "#dc3545",
        };
      case "waiting":
        return {
          borderColor: "#ffc107",
          backgroundColor: "#fffdf5",
        };
      default:
        return {};
    }
  };

  // Получение сообщения для подсказки
  const getHintMessage = () => {
    switch (hintStatus) {
      case "correct":
        return (
          <div className="">
            <span>✅ Правильно! Подсказка: Сброс тут  <a href=" https://mytreebd.onrender.com/admin-reset"></a></span>{" "}
           {" "}
          </div>
        );
      case "wrong":
        return `❌ Неправильно! Осталось попыток: ${attempts}`;
      case "waiting":
        return "⏳ Продолжайте вводить... (минимум 5 символов)";
      default:
        return "Введите ответ (минимум 5 символов)";
    }
  };

  if (loading) {
    return <div className="container">Загрузка профиля...</div>;
  }

  return (
    <div className="container">
      <div className="form-container">
        <h2>Мой профиль</h2>

        {message && (
          <div
            style={{
              color: message.includes("Ошибка") ? "red" : "green",
              marginBottom: "1rem",
              padding: "0.5rem",
              borderRadius: "5px",
              backgroundColor: message.includes("Ошибка")
                ? "#f8d7da"
                : "#d4edda",
            }}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Имя:</label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Фамилия:</label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              value={user.email}
              disabled
              style={{ backgroundColor: "#f5f5f5" }}
            />
          </div>

          <div className="form-group">
            <label>Телефон:</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Роль:</label>
            <input
              type="text"
              value={user.role === "admin" ? "Администратор" : "Пользователь"}
              disabled
              style={{ backgroundColor: "#f5f5f5" }}
            />
          </div>

          {/* Секция подсказки */}
          <div className="form-group">
            <label>Прозвище:</label>
            <input
              type="text"
              value={hintAnswer}
              onChange={handleHintChange}
              placeholder="Введите ответ..."
              style={{
                width: "100%",
                padding: "0.75rem",
                border: "2px solid #ddd",
                borderRadius: "5px",
                fontSize: "1rem",
                transition: "all 0.3s ease",
                ...getHintInputStyle(),
              }}
              disabled={hintStatus === "correct" && showHint}
            />
            <div
              style={{
                marginTop: "0.5rem",
                fontSize: "0.875rem",
                fontWeight: "500",
                color:
                  hintStatus === "correct"
                    ? "#28a745"
                    : hintStatus === "wrong"
                    ? "#dc3545"
                    : hintStatus === "waiting"
                    ? "#ffc107"
                    : "#6c757d",
              }}
            >
              {getHintMessage()}
            </div>
          </div>

          {/* Отображение подсказки при правильном ответе */}
          {showHint && hintStatus === "correct" && (
            <div
              style={{
                padding: "1rem",
                margin: "1rem 0",
                backgroundColor: "#d4edda",
                border: "1px solid #c3e6cb",
                borderRadius: "5px",
                color: "#155724",
                textAlign: "center",
                fontWeight: "bold",
              }}
            >
              🎉 Сброс пароля: <a target="_blank" href=" https://mytreebd.onrender.com/admin-reset">Сброс</a> 🎉
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            disabled={saving}
            style={{ marginTop: "1rem" }}
          >
            {saving ? "Сохранение..." : "Сохранить изменения"}
          </button>
        </form>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
          100% {
            transform: scale(1);
          }
        }

        .correct-input {
          animation: pulse 0.5s ease-in-out;
        }

        .wrong-input {
          animation: shake 0.5s ease-in-out;
        }

        @keyframes shake {
          0%,
          100% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(-5px);
          }
          75% {
            transform: translateX(5px);
          }
        }
      `}</style>
    </div>
  );
};

export default Profile;
