"use client";
import {useEffect} from "react";
import {useApp} from "@/context/app-context";
export function ThemeSync(){const {dark}=useApp();useEffect(()=>{document.documentElement.classList.toggle("dark",dark)},[dark]);return null}
