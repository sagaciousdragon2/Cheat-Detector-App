import { BASE_URL } from "../../constants";

const getUser = async (id: string, password: string) => {
  try {
    const res = await fetch(`${BASE_URL}/login`, {
      method: "POST",
      body: JSON.stringify({ id, password }),
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });

    const data = await res.json();

    if (!res.ok || data.err) {
      const data = await res.json();
      throw new Error(data.err || "Failed to signin user!");
    }

    return {
      id: data?.id,
      fname: data?.fname,
      lname: data?.lname,
      token: data?.token,
    };
  } catch (e) {
    throw new Error(e.message || "Failed to signin user!");
  }
};

const submitExam = async (
  studentId: string,
  examId: string,
  answers: string[],
  token: string
) => {
  // MOCKED SUBMISSION to bypass backend
  console.log("Mock submitting exam...", { studentId, examId, answers });
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ message: "Exam submitted successfully (MOCKED)" });
    }, 1000);
  });
};

export { getUser, submitExam };
