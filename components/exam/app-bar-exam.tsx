import { AppBar, Button, IconButton, Toolbar, Typography } from "@mui/material";
import ExamTimer from "./exam-timer";

import { useAppSelector } from "../../hooks";
import { submitExam } from "../../helpers/api/user-api";
import { useRouter } from "next/router";
import { useState } from "react";
import { toast } from "react-toastify";
import { useSession } from "next-auth/react";
import { LoadingBarRef } from "react-top-loading-bar";

// TODO:
//
// Handle Loading statewide
//

interface AppBarExamProps {
  examName: string;
  loadingBarRef: React.RefObject<LoadingBarRef>;
  onEndExam?: () => void;
}

const AppBarExam: React.FC<AppBarExamProps> = ({ examName, loadingBarRef, onEndExam: customEndExam }) => {
  const session = useSession();
  const activeExam = useAppSelector((state) => state.exam.activeExam);
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const onEndExam = async () => {
    // If custom handler is provided, use it instead
    if (customEndExam) {
      customEndExam();
      return;
    }

    setIsLoading(true);
    loadingBarRef.current.continuousStart(50);

    try {
      const result = await submitExam(
        session.data?.user.id,
        activeExam.exam._id,
        activeExam.answerKeys,
        session.data?.user.token
      );

      router.replace("/dashboard");
    } catch (e) {
      console.log(e);
      toast(e.message || "Failed to submit exam, please try again!");
    } finally {
      setIsLoading(false);
      loadingBarRef.current.continuousStart(50);
    }
  };

  return (
    <>
      <AppBar
        position="static"
        sx={{
          background: 'linear-gradient(135deg, #6B8E23 0%, #8B4513 100%)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
        }}
      >
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
            {examName}
          </Typography>

          <ExamTimer onTimerEnd={onEndExam} />

          <Button
            variant="contained"
            sx={{
              opacity: isLoading ? 0.8 : 1,
              ml: 3,
              background: 'linear-gradient(135deg, #D2691E 0%, #CD853F 100%)',
              fontWeight: 600,
              padding: '0.6rem 1.8rem',
              borderRadius: '10px',
              boxShadow: '0 4px 15px rgba(210, 105, 30, 0.3)',
              '&:hover': {
                background: 'linear-gradient(135deg, #CD853F 0%, #D2691E 100%)',
                transform: 'translateY(-2px)',
                boxShadow: '0 6px 20px rgba(210, 105, 30, 0.4)',
              },
              transition: 'all 0.3s ease',
            }}
            onClick={onEndExam}
            disabled={isLoading}
            disableElevation
          >
            End Exam
          </Button>
        </Toolbar>
      </AppBar>
    </>
  );
};

export default AppBarExam;
