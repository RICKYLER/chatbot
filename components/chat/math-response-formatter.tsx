"use client"

import { useEffect } from "react"
import type { JSX } from "react"

interface MathResponseFormatterProps {
  content: string
}

export function MathResponseFormatter({ content }: MathResponseFormatterProps) {
  useEffect(() => {
    if (typeof window !== "undefined" && (window as any).MathJax) {
      ;(window as any).MathJax.typesetPromise?.().catch((err: any) => console.log(err))
    }
  }, [content])

  const lines = content.split("\n")
  const elements: JSX.Element[] = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    const trimmed = line.trim()

    // Skip empty lines but preserve spacing
    if (!trimmed) {
      elements.push(<div key={`empty-${i}`} className="h-2" />)
      i++
      continue
    }

    // Given Information Section
    if (trimmed.startsWith("Given")) {
      const givenLines = [line]
      i++
      while (i < lines.length && lines[i].trim() && !lines[i].match(/^\(/)) {
        givenLines.push(lines[i])
        i++
      }
      elements.push(
        <div key={`given-${i}`} className="bg-slate-700 p-4 rounded-lg space-y-2 mb-4">
          <h3 className="text-slate-100 font-bold text-base">Given Information</h3>
          {givenLines.map((l, idx) => (
            <p key={idx} className="text-slate-200 text-sm leading-relaxed">
              {l.trim()}
            </p>
          ))}
        </div>,
      )
      continue
    }

    // Main section headers like (a), (b), (c)
    if (trimmed.match(/^$$[a-z]$$\s+/)) {
      const sectionLines = [line]
      i++
      while (i < lines.length && lines[i].trim() && !lines[i].match(/^$$[a-z]$$\s+/) && !lines[i].match(/^Answers/)) {
        sectionLines.push(lines[i])
        i++
      }
      elements.push(
        <div key={`section-${i}`} className="space-y-3 mb-6">
          <h2 className="text-white font-bold text-lg border-b border-slate-500 pb-2">{trimmed}</h2>
          <div className="space-y-2 ml-2">
            {sectionLines.slice(1).map((l, idx) => {
              const ltrim = l.trim()
              // Stock subsections
              if (ltrim.match(/^Stock\s+[A-Z]/)) {
                return (
                  <h3 key={idx} className="text-slate-100 font-bold text-base mt-3">
                    {ltrim}
                  </h3>
                )
              }
              // Numbered calculations
              if (ltrim.match(/^[A-Za-z]+:/)) {
                return (
                  <p key={idx} className="text-slate-200 text-sm leading-relaxed font-semibold">
                    {ltrim}
                  </p>
                )
              }
              return (
                <p key={idx} className="text-slate-200 text-sm leading-relaxed whitespace-pre-wrap">
                  {ltrim}
                </p>
              )
            })}
          </div>
        </div>,
      )
      continue
    }

    // Answers section
    if (trimmed.startsWith("Answers")) {
      const answerLines = [line]
      i++
      while (i < lines.length && lines[i].trim()) {
        answerLines.push(lines[i])
        i++
      }
      elements.push(
        <div key={`answers-${i}`} className="bg-slate-700 p-4 rounded-lg space-y-2 mt-6">
          <h3 className="text-slate-100 font-bold text-base">{trimmed}</h3>
          {answerLines.slice(1).map((l, idx) => (
            <p key={idx} className="text-slate-200 text-sm leading-relaxed font-semibold">
              {l.trim()}
            </p>
          ))}
        </div>,
      )
      continue
    }

    // Regular text
    elements.push(
      <p key={`text-${i}`} className="text-slate-200 text-sm leading-relaxed whitespace-pre-wrap">
        {trimmed}
      </p>,
    )
    i++
  }

  return <div className="space-y-3 text-white font-mono text-sm leading-relaxed">{elements}</div>
}
