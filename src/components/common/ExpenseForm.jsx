import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";

import { Button } from "../../components/ui/button";
import api from "../../api/axios";
import { toast } from "../ui/toast";

const formSchema = z.object({
  name: z.string().min(3, "Must be at least 3 characters"),
  amount: z.coerce.number().min(1, "Must be at least 1"),
});

const ExpenseForm = ({ tripData }) => {
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      amount: "",
    },
  });

  const onSubmit = async (data) => {
    const budgetData = {
      total: tripData.budget.total,
      spent: tripData.budget.spent + data.amount,
      expenses: [...tripData.budget.expenses, data],
    };

    try {
      const response = await api.patch(`/trip/${tripData._id}`, {
        budget: budgetData,
      });

      if (response.status == 200) {
        toast.add({
          type: "succes",
          description: "Expense added successfully",
        });
        form.reset();
      } else {
        toast.add({
          type: "error",
          description: "Error occured while adding expense",
        });
      }
    } catch (e) {
      toast.add({
        type: "error",
        description: e.message || "Error occured while adding expense",
      });
    }
  };

  return (
    <Card className="mt-4">
      <CardHeader>
        <CardTitle>Add Expense</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-sm font-medium">Expense Name</label>

            <input
              type="text"
              placeholder="Enter expense name"
              {...form.register("name")}
              className="w-full border rounded-md p-2 mt-1 outline-none focus:ring-2 focus:ring-blue-500"
            />

            {form.formState.errors.name && (
              <p className="text-red-500 text-xs mt-1">
                {form.formState.errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium">Amount</label>

            <input
              type="number"
              placeholder="Enter amount"
              {...form.register("amount")}
              className="w-full border rounded-md p-2 mt-1 outline-none focus:ring-2 focus:ring-blue-500"
            />

            {form.formState.errors.amount && (
              <p className="text-red-500 text-xs mt-1">
                {form.formState.errors.amount.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full bg-blue-700 hover:bg-blue-800"
          >
            Add Expense
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default ExpenseForm;
