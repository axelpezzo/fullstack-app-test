import { createEnrollment } from "@/lib/api";
import type { EnrollmentState } from "@/types";
import { useState } from "react";

export function useEnrollment() {
  const [state, setState] = useState<EnrollmentState>({ status: "idle" });

  async function enroll(courseId: string) {
    setState({ status: "loading" });

    try {
      await createEnrollment({ course_id: courseId });
      setState({ status: "enrolled" });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Request failed";
      setState({ status: "error", message });
    }
  }

  return { ...state, enroll };
}
