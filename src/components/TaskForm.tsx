// TODO: Create the TaskForm component
// Requirements:
// - Form fields: title (required), description (optional), priority dropdown, due date
// - Form validation with error messages
// - Handle form submission
// - Clear form after successful submission
// - Use controlled components

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { TaskFormData, Priority, Task } from "@/types/Task";

interface TaskFormProps {
  initialData?: TaskFormData;
  editing?: boolean;
  onSubmit: (data: TaskFormData) => void;
  onCancel: () => void;
}

export const TaskForm = ({
  initialData,
  editing,
  onSubmit,
  onCancel,
}: TaskFormProps) => {
  const [form, setForm] = useState<TaskFormData>(
    initialData || {
      title: "",
      description: "",
      priority: "medium",
      dueDate: "",
    }
  );
  const [errors, setErrors] = useState<{ [K in keyof TaskFormData]?: string }>(
    {}
  );

  // If editing, update form state when initialData changes
  useEffect(() => {
    if (initialData) setForm(initialData);
  }, [initialData]);

  // Validate form fields and set error messages
  // Returns true if valid, false otherwise
  const validate = (): boolean => {
    const newErrors: typeof errors = {};
    // Title is required and max 100 chars
    if (!form.title.trim()) newErrors.title = "Title is required.";
    if (form.title.length > 100) newErrors.title = "Max 100 characters.";
    // Description is optional, max 500 chars
    if (form.description && form.description.length > 500)
      newErrors.description = "Max 500 characters.";
    // Due date is required
    if (!form.dueDate) newErrors.dueDate = "Due date is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Generic change handler for input, textarea, and select fields
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  // Handler for priority dropdown (typed)
  const handlePriorityChange = (value: Priority) => {
    setForm((f) => ({ ...f, priority: value }));
  };

  // Form submit handler
  // Validates, calls onSubmit, and resets form if successful
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
    setForm({ title: "", description: "", priority: "medium", dueDate: "" });
    setErrors({});
  };

  // Render the form UI
  // Each field includes validation, accessibility, and spacing
  return (
    <Card aria-label={editing ? "Edit Task" : "Add New Task"}>
      <CardHeader>
        <CardTitle>{editing ? "Edit Task" : "Add New Task"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title input with validation and spacing */}
          <div>
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              name="title"
              value={form.title}
              onChange={handleChange}
              maxLength={100}
              required
              aria-invalid={!!errors.title}
              aria-describedby="title-error"
              placeholder="Task title..."
              className={`mt-3 ${errors.title ? "border-destructive" : ""}`}
            />
            {errors.title && (
              <p id="title-error" className="text-destructive text-xs mt-1">
                {errors.title}
              </p>
            )}
          </div>
          {/* Description textarea with validation and spacing */}
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              value={form.description}
              onChange={handleChange}
              maxLength={500}
              aria-invalid={!!errors.description}
              aria-describedby="desc-error"
              placeholder="Task description... (optional)"
              className={`mt-3 ${
                errors.description ? "border-destructive" : ""
              }`}
            />
            {errors.description && (
              <p id="desc-error" className="text-destructive text-xs mt-1">
                {errors.description}
              </p>
            )}
          </div>
          {/* Priority dropdown with dark text and spacing */}
          <div>
            <Label htmlFor="priority">Priority</Label>
            <select
              id="priority"
              name="priority"
              value={form.priority}
              onChange={(e) => handlePriorityChange(e.target.value as Priority)}
              className="w-full border rounded px-2 py-1 mt-3 text-gray-900"
              aria-label="Priority"
            >
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
          {/* Due date input with validation and spacing */}
          <div>
            <Label htmlFor="dueDate">Due Date *</Label>
            <Input
              id="dueDate"
              name="dueDate"
              type="date"
              value={form.dueDate}
              onChange={handleChange}
              required
              aria-invalid={!!errors.dueDate}
              aria-describedby="due-error"
              className={`mt-3 ${errors.dueDate ? "border-destructive" : ""}`}
            />
            {errors.dueDate && (
              <p id="due-error" className="text-destructive text-xs mt-1">
                {errors.dueDate}
              </p>
            )}
          </div>
          {/* Submit and Cancel buttons */}
          <div className="flex gap-2 pt-2">
            <Button type="submit" disabled={Object.keys(errors).length > 0}>
              {editing ? "Update Task" : "Add Task"}
            </Button>
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};
