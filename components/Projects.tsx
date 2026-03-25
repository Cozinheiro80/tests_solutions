"use client";

import { useMemo, useState } from "react";

type ProjectStatus = "active" | "archived" | "draft";

interface Project {
  id: number;
  name: string;
  status: ProjectStatus;
  owner: string;
}

const projects: Project[] = [
  { id: 1, name: "Portail RH", status: "active", owner: "Alice" },
  { id: 2, name: "Dashboard Finance", status: "archived", owner: "Bob" },
  { id: 3, name: "CRM Sales", status: "active", owner: "Charlie" },
  { id: 4, name: "Extranet Client", status: "draft", owner: "Eva" },
];

const statusOptions: Array<ProjectStatus | "all"> = [
  "all",
  "active",
  "archived",
  "draft",
];

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<ProjectStatus | "all">("all");

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.name.toLowerCase().includes(search.toLowerCase()) ||
        project.owner.toLowerCase().includes(search.toLowerCase());

      const matchesStatus = status === "all" ? true : project.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [search, status]);

  return (
    <main style={{ maxWidth: 800, margin: "40px auto", fontFamily: "Arial" }}>
      <h1>Liste des projets</h1>

      <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Rechercher par nom ou owner"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          style={{ flex: 1, padding: 10 }}
        />

        <select
          value={status}
          onChange={(event) =>
            setStatus(event.target.value as ProjectStatus | "all")
          }
          style={{ padding: 10 }}
        >
          {statusOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <p>
        <strong>{filteredProjects.length}</strong> résultat(s)
      </p>

      {filteredProjects.length === 0 ? (
        <p>Aucun résultat.</p>
      ) : (
        <ul style={{ padding: 0, listStyle: "none" }}>
          {filteredProjects.map((project) => (
            <li
              key={project.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: 8,
                padding: 16,
                marginBottom: 12,
              }}
            >
              <h2 style={{ margin: "0 0 8px" }}>{project.name}</h2>
              <p style={{ margin: "0 0 4px" }}>
                <strong>Owner :</strong> {project.owner}
              </p>
              <p style={{ margin: 0 }}>
                <strong>Statut :</strong> {project.status}
              </p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
