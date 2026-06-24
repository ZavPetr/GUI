"use client";
import { useState, useEffect } from "react";
import BackLink from "@/components/BackLink";
import Card from "@/components/Card";
import Button from "@/components/Button";

export default function Homeworks() {
  const [isMounted, setIsMounted] = useState(false);

  const [tasks, setTasks] = useState(() => {
    if (typeof window !== "undefined") {
      const savedTasks = localStorage.getItem("student-tasks");
      if (savedTasks) {
        return JSON.parse(savedTasks);
      }
    }
    return ["Koupit kafe", "Udělat zápočet"];
  });

  const [text, setText] = useState("");

  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("student-tasks", JSON.stringify(tasks));
    }
  }, [tasks, isMounted]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  if (!isMounted) return null;

  const delTask = (indexToDel: number) => {
    const newArray = tasks.filter((_: string, i: number) => i !== indexToDel);
    setTasks(newArray);
  };

  const delAllTasks = () => {
    setTasks([]);
  };

  return (
    <main className="p-10 max-w-2xl mx-auto">
      <BackLink />
      <h1 className="text-3xl font-bold my-5">Seznam úkolů</h1>

      <div className="flex gap-2 mb-10">
        <input
          onChange={(e) => setText(e.target.value)}
          value={text}
          placeholder="Napiš úkol..."
          className="border-2 border-black p-3 rounded-xl grow text-black"
        />
        <Button
          variant="black"
          onClick={() => {
            if (text.trim() !== "") {
              setTasks([...tasks, text]);
              setText("");
            }
          }}
        >
          Přidat
        </Button>

        <button onClick={delAllTasks} className="text-red-500 font-bold px-3 hover:underline">
          Smazat Vše
        </button>
      </div>

      {tasks.length === 0 && (
        <p className="text-center text-gray-500 mt-10 italic">Hotovo! Nemáš žádné úkoly.</p>
      )}

      <ul className="space-y-3">
        {tasks.map((u: string, i: number) => (
          <li key={i}>
            <Card className="flex justify-between items-center py-4">
              <span className="text-lg font-medium">{u}</span>
              <button onClick={() => delTask(i)} className="text-red-500 font-bold hover:underline">
                Smazat
              </button>
            </Card>
          </li>
        ))}
      </ul>
    </main>
  );
}