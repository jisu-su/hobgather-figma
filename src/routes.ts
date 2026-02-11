import { createBrowserRouter } from "react-router-dom";
import Root from "./components/Root";
import Home from "./components/Home";
import CategoryDetail from "./components/CategoryDetail";
import MeetingDetail from "./components/MeetingDetail";
import MatchComplete from "./components/MatchComplete";
import MyPage from "./components/MyPage";
import Rating from "./components/Rating";
import Search from "./components/Search";
import CreateMeeting from "./components/CreateMeeting";
import Chat from "./components/Chat";
import NotFound from "./components/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "category/:id", Component: CategoryDetail },
      { path: "meeting/:id", Component: MeetingDetail },
      { path: "match-complete/:id", Component: MatchComplete },
      { path: "mypage", Component: MyPage },
      { path: "rating/:meetingId", Component: Rating },
      { path: "search", Component: Search },
      { path: "create", Component: CreateMeeting },
      { path: "chat", Component: Chat },
      { path: "*", Component: NotFound },
    ],
  },
]);
