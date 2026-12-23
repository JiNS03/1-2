import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import { GameListPage } from "./pages/GameListPage.jsx";
import { GameDetailPage } from "./pages/GameDetailPage.jsx";
import { GameNewPage } from "./pages/GameNewPage.jsx";
import { GameEditPage } from "./pages/GameEditPage.jsx";
import { RecordsPage } from "./pages/RecordsPage.jsx";
import { AboutPage } from "./pages/AboutPage.jsx";
import { NotFoundPage } from "./pages/NotFoundPage.jsx";

/** 라우트 표: 모든 페이지가 공통 Layout(헤더 · 푸터) 안에 들어간다 */
export const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<HomePage />} />
      <Route path="games" element={<GameListPage />} />
      <Route path="games/new" element={<GameNewPage />} />
      <Route path="games/:id" element={<GameDetailPage />} />
      <Route path="games/:id/edit" element={<GameEditPage />} />
      <Route path="records" element={<RecordsPage />} />
      <Route path="about"element={<AboutPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
);
