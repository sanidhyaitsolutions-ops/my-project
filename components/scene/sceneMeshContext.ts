"use client";

import { createContext, type RefObject } from "react";
import type { Mesh } from "three";

export const SceneMeshContext = createContext<RefObject<Mesh> | null>(null);
