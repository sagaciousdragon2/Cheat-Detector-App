import { GetServerSideProps } from "next";
import { getSession, useSession } from "next-auth/react";
import Head from "next/head";
import { useEffect, useRef } from "react";
import LoadingBar, { LoadingBarRef } from "react-top-loading-bar";
import Dashboard from "../../components/dashboard/dashboard";
import NavBarDashboard from "../../components/dashboard/navbar-dashboard";
import { getAssignedExams } from "../../utils/api/exam-api";
import { useAppDispatch } from "../../hooks";
import { AssignedExam } from "../../interfaces/exam-models";
import { examActions } from "../../store/exam-store";

interface DashboardPageProps {
  exams: AssignedExam[];
  error: string;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ exams, error }) => {
  const dispatch = useAppDispatch();
  const loadingBarRef: React.Ref<LoadingBarRef> = useRef(null);

  useEffect(() => {
    if (!exams) {
      return;
    }

    dispatch(examActions.setAssignedExams(exams));
  }, [dispatch, exams]);

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <Head>
        <title>CheatDetector Dashboard</title>
      </Head>
      <LoadingBar color="#ffffff" ref={loadingBarRef} />
      <NavBarDashboard loadingBarRef={loadingBarRef} />
      <Dashboard loadingBarRef={loadingBarRef} />
    </div>
  );
};

const getServerSideProps: GetServerSideProps = async (context) => {
  // BYPASS: Removed session check and API call

  const mockExams: AssignedExam[] = [
    {
      _id: "exam123",
      questionCount: 10,
      name: "General Knowledge Quiz",
      startDate: new Date().toISOString(),
      endDate: new Date(new Date().getTime() + 24 * 60 * 60 * 1000).toISOString(),
      duration: 30,
      status: "pending",
    },
  ];

  return {
    props: {
      exams: mockExams,
      error: null,
    },
  };
};

export default DashboardPage;
export { getServerSideProps };
