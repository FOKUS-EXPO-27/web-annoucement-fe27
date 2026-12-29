import { useEffect, useMemo, useState } from "react";
import CampusModal from "../components/campus/CampusModal";
import QuizIntro from "../components/quiz/QuizIntro";
import QuizQuestion from "../components/quiz/QuizQuestion";
import QuizResult from "../components/quiz/QuizResult";
import quizBankData from "../data/quizBank.json";
import type { Bank, Likert, Major, Stage1Answers, Stage2Answers } from "../lib/FindMyMajor";
import { getResult, stage2Questions } from "../lib/FindMyMajor";
import type { University } from "../types/fe27";

const bank = quizBankData as unknown as Bank;
const likertOptions = quizBankData.likert;

type QuizPhase = "intro" | "stage1" | "stage2" | "tiebreaker" | "result";

export default function MajorQuiz() {
  const [phase, setPhase] = useState<QuizPhase>("intro");
  const [stage1Index, setStage1Index] = useState(0);
  const [stage1Answers, setStage1Answers] = useState<Stage1Answers>({});
  const [stage2Index, setStage2Index] = useState(0);
  const [stage2Answers, setStage2Answers] = useState<Stage2Answers>({});
  const [tieMajors, setTieMajors] = useState<Major[]>([]);
  const [tieChoice, setTieChoice] = useState<string | undefined>(undefined);
  const [activeCampus, setActiveCampus] = useState<University | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const isStage1Complete = useMemo(() => bank.stage1.every((q) => stage1Answers[q.id] !== undefined), [stage1Answers]);

  const s2Questions = useMemo(() => {
    if (!isStage1Complete) return [];
    return stage2Questions(bank, stage1Answers);
  }, [isStage1Complete, stage1Answers]);

  const isStage2Complete = useMemo(
    () =>
      s2Questions.length > 0 &&
      s2Questions.every((q) => {
        const picks = stage2Answers[q.id];
        return Boolean(picks && picks.length >= 1 && picks.length <= 2 && new Set(picks).size === picks.length);
      }),
    [s2Questions, stage2Answers],
  );

  // Jaga agar getResult() hanya dipanggil saat seluruh jawaban Stage 1 & Stage 2 valid
  const finalResult = useMemo(() => {
    if (phase !== "result" || !isStage1Complete || !isStage2Complete) return null;
    try {
      return getResult(bank, stage1Answers, stage2Answers, tieChoice);
    } catch {
      return null;
    }
  }, [phase, isStage1Complete, isStage2Complete, stage1Answers, stage2Answers, tieChoice]);

  const scrollTopSmooth = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleStart = () => {
    setStage1Answers({});
    setStage2Answers({});
    setStage1Index(0);
    setStage2Index(0);
    setTieMajors([]);
    setTieChoice(undefined);
    setPhase("stage1");
    scrollTopSmooth();
  };

  const handleRestart = () => {
    setStage1Answers({});
    setStage2Answers({});
    setStage1Index(0);
    setStage2Index(0);
    setTieMajors([]);
    setTieChoice(undefined);
    setPhase("intro");
    scrollTopSmooth();
  };

  // Stage 1 handlers
  const currentS1 = bank.stage1[stage1Index];
  const handleSelectLikert = (value: Likert) => {
    if (!currentS1) return;
    setStage1Answers((prev) => ({ ...prev, [currentS1.id]: value }));
  };

  // Stage 2 handlers (1 utama wajib + opsional 1 cadangan, tanpa duplikat)
  const currentS2 = s2Questions[stage2Index];
  const handleTogglePick = (majorId: string) => {
    if (!currentS2) return;
    setStage2Answers((prev) => {
      const existing = prev[currentS2.id] ?? [];
      if (existing.includes(majorId)) {
        return {
          ...prev,
          [currentS2.id]: existing.filter((id) => id !== majorId),
        };
      }
      if (existing.length < 2) {
        return { ...prev, [currentS2.id]: [...existing, majorId] };
      }
      // Jika sudah memilih 2, ganti pilihan cadangan (index 1)
      return { ...prev, [currentS2.id]: [existing[0], majorId] };
    });
  };

  const handlePrev = () => {
    if (phase === "stage1") {
      if (stage1Index === 0) {
        setPhase("intro");
      } else {
        setStage1Index((prev) => prev - 1);
      }
    } else if (phase === "stage2") {
      if (stage2Index === 0) {
        setStage1Index(bank.stage1.length - 1);
        setPhase("stage1");
      } else {
        setStage2Index((prev) => prev - 1);
      }
    } else if (phase === "tiebreaker") {
      setStage2Index(Math.max(0, s2Questions.length - 1));
      setPhase("stage2");
    }
    scrollTopSmooth();
  };

  const handleNext = () => {
    if (phase === "stage1") {
      if (!currentS1 || stage1Answers[currentS1.id] === undefined) return;
      if (stage1Index < bank.stage1.length - 1) {
        setStage1Index((prev) => prev + 1);
      } else {
        setStage2Index(0);
        setPhase("stage2");
      }
      scrollTopSmooth();
      return;
    }

    if (phase === "stage2") {
      const picks = currentS2 ? stage2Answers[currentS2.id] : undefined;
      if (!picks || picks.length < 1) return;

      if (stage2Index < s2Questions.length - 1) {
        setStage2Index((prev) => prev + 1);
        scrollTopSmooth();
        return;
      }

      // Semua soal Stage 2 sudah selesai -> evaluasi apakah perlu tie-breaker
      if (isStage1Complete && isStage2Complete) {
        const res = getResult(bank, stage1Answers, stage2Answers);
        if (res.tieBreaker && res.tieBreaker.length > 1) {
          setTieMajors(res.tieBreaker);
          setTieChoice(undefined);
          setPhase("tiebreaker");
          scrollTopSmooth();
          return;
        }
        setTieChoice(undefined);
        setPhase("result");
      }
      return;
    }

    if (phase === "tiebreaker") {
      if (!tieChoice) return;
      setPhase("result");
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-72px)] flex-col bg-[var(--fe-indigo)] text-white">
      {phase === "intro" && <QuizIntro stage1Count={bank.stage1.length} stage2Count={9} onStart={handleStart} />}

      {phase === "stage1" && currentS1 && (
        <QuizQuestion
          mode="stage1"
          questionIndex={stage1Index}
          totalQuestions={bank.stage1.length}
          stage1Item={currentS1}
          likertOptions={likertOptions}
          selectedLikert={stage1Answers[currentS1.id]}
          onSelectLikert={handleSelectLikert}
          onPrev={handlePrev}
          onNext={handleNext}
          onRestart={handleRestart}
          isLast={stage1Index === bank.stage1.length - 1}
          canProceed={stage1Answers[currentS1.id] !== undefined}
        />
      )}

      {phase === "stage2" && currentS2 && (
        <QuizQuestion
          mode="stage2"
          questionIndex={stage2Index}
          totalQuestions={s2Questions.length}
          stage2Item={currentS2}
          selectedPicks={stage2Answers[currentS2.id] ?? []}
          onTogglePick={handleTogglePick}
          onPrev={handlePrev}
          onNext={handleNext}
          onRestart={handleRestart}
          isLast={stage2Index === s2Questions.length - 1}
          canProceed={(stage2Answers[currentS2.id]?.length ?? 0) >= 1}
        />
      )}

      {phase === "tiebreaker" && (
        <QuizQuestion
          mode="tiebreaker"
          questionIndex={0}
          totalQuestions={1}
          tieMajors={tieMajors}
          selectedTieMajorId={tieChoice}
          onSelectTie={setTieChoice}
          onPrev={handlePrev}
          onNext={handleNext}
          onRestart={handleRestart}
          isLast={true}
          canProceed={Boolean(tieChoice)}
        />
      )}

      {phase === "result" && finalResult && <QuizResult top3={finalResult.top3} categories={finalResult.categories} lowConfidence={finalResult.lowConfidence} onRestart={handleRestart} onSelectCampus={setActiveCampus} />}

      <CampusModal campus={activeCampus} onClose={() => setActiveCampus(null)} />
    </div>
  );
}
