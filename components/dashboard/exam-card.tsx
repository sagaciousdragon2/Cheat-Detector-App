import {
  Button,
  Card,
  CardActions,
  CardContent,
  Divider,
  Grid,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
  Chip,
} from "@mui/material";
import Link from "next/link";
import { AssignedExam } from "../../interfaces/exam-models";
import classes from "./exam-card.module.scss";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import TimelapseIcon from "@mui/icons-material/Timelapse";
import DateRangeIcon from "@mui/icons-material/DateRange";
import FormatListNumberedIcon from "@mui/icons-material/FormatListNumbered";
import moment, { monthsShort } from "moment";
import { Stack } from "@mui/system";
import { LoadingBarRef } from "react-top-loading-bar";

// TODO: Disable button for past or future exam

interface ExamCardProps {
  exam: AssignedExam;
  loadingBarRef: React.RefObject<LoadingBarRef>;
}

const ExamCard: React.FC<ExamCardProps> = ({ exam, loadingBarRef }) => {
  const startDate = new Date(exam.startDate);
  const endDate = new Date(exam.endDate);

  const startDateFormatted = moment(startDate).format("lll");
  const endDateFormatted = moment(endDate).format("lll");
  const duration = moment.duration(exam.duration, "seconds").as("minutes");

  return (
    <div>
      <Card
        sx={{
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
          borderRadius: "12px",
          border: "1px solid #e0e0e0",
          background: "#ffffff",
          transition: "all 0.2s ease",
          "&:hover": {
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.12)",
          },
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Typography
            sx={{
              fontSize: 18,
              fontWeight: 600,
              color: "#2c3e50",
              mb: 2,
            }}
          >
            {exam?.name}
          </Typography>

          <Divider sx={{ mb: 2 }} />

          <List sx={{ py: 0 }}>
            <ListItem sx={{ px: 0, py: 1 }}>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DateRangeIcon sx={{ color: "#6B8E23", fontSize: 20 }} />
              </ListItemIcon>
              <ListItemText
                primaryTypographyProps={{
                  fontSize: 13,
                  color: "#666",
                }}
              >
                {startDateFormatted} → {endDateFormatted}
              </ListItemText>
            </ListItem>

            <ListItem sx={{ px: 0, py: 1 }}>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <TimelapseIcon sx={{ color: "#8B4513", fontSize: 20 }} />
              </ListItemIcon>
              <ListItemText
                primary={`${duration} Minutes`}
                primaryTypographyProps={{
                  fontSize: 13,
                  color: "#666",
                }}
              />
            </ListItem>

            <ListItem sx={{ px: 0, py: 1 }}>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <FormatListNumberedIcon sx={{ color: "#D2691E", fontSize: 20 }} />
              </ListItemIcon>
              <ListItemText
                primary={`${exam.questionCount} Questions`}
                primaryTypographyProps={{
                  fontSize: 13,
                  color: "#666",
                }}
              />
            </ListItem>
          </List>
        </CardContent>
        <CardActions sx={{ px: 3, pb: 3, pt: 0 }}>
          <Link href={`/exam/${exam._id}`}>
            <Button
              variant="contained"
              sx={{
                background: "#6B8E23",
                color: "white",
                fontWeight: 600,
                padding: "0.6rem 1.5rem",
                borderRadius: "8px",
                textTransform: "none",
                fontSize: "0.95rem",
                boxShadow: "none",
                "&:hover": {
                  background: "#5a7a1e",
                  boxShadow: "0 2px 8px rgba(107, 142, 35, 0.3)",
                },
              }}
              onClick={() => {
                loadingBarRef.current.continuousStart(50);
              }}
            >
              Start Exam
            </Button>
          </Link>
        </CardActions>
      </Card>
    </div>
  );
};

export default ExamCard;
