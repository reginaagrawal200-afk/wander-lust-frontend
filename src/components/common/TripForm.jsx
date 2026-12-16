import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import * as z from "zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import api from "../../api/axios";

import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import { toast } from "../ui/toast";

const budgetSchema = z.object({
  total: z.coerce.number().min(1, "Must be atleast 1"),
  spent: z.coerce.number().optional(),
});

const formSchema = z
  .object({
    title: z.string().min(5, "Must be atleast 5 characters"),
    description: z.string().min(20, "Must be atleast 20 characters"),
    startDate: z.coerce.date(),
    endDate: z.coerce.date(),
    destinations: z
      .array(z.string().min(3, "Must be atleast 3 characters"))
      .min(1, "Atleast one destination is required"),
    budget: budgetSchema,
  })
  .refine(
    (data) => {
      return data.startDate <= data.endDate;
    },
    {
      message: "Start date must be before end date",
      path: ["startDate"],
    },
  );

const TripForm = ({ tripDetails }) => {
  const navigate = useNavigate();

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: tripDetails || {
      title: "",
      description: "",
      startDate: new Date().toISOString().split("T")[0],
      endDate: new Date().toISOString().split("T")[0],
      destinations: [" "],
      budget: {
        total: "",
        spent: "",
      },
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "destinations",
  });

  const onSubmit = async (data) => {
    console.log(data);

    try {
      const response = await api.post("/trip", data);

      if (response.status === 201) {
        toast.add({ type: "success", message: "Trip created successfully" });
        navigate("/trips");
      } else {
        toast.add({ type: "error", message: "Error creating trip." });
        console.log(response);
      }
    } catch (error) {
      toast.add({
        type: "error",
        message: error.message || "Error creating trip",
      });
      console.log(error);
    }
  };

  const onEdit = async (data) => {
    console.log(data);

    try {
      const response = await api.patch(`/trip/${tripDetails._id}`, data);

      if (response.status === 200) {
        toast.add({ type: "success", message: "Trip updated successfully" });
        navigate("/trips");
      } else {
        toast.add({ type: "error", message: "Error updating trip." });
        console.log(response);
      }
    } catch (error) {
      toast.add({
        type: "error",
        message: error.message || "Error updating trip",
      });
      console.log(error);
    }
  };

  return (
    <form
      className="px-4 py-8 lg::py-20"
      onSubmit={form.handleSubmit(tripDetails ? onEdit : onSubmit)}
    >
      <Card className="w-full lg:w-2/5 mx-auto">
        <CardHeader>
          <CardTitle> {tripDetails ? "Edit" : "Add"} your Trip</CardTitle>
          <CardDescription>
            Fill out the details of your next trip.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <Controller
            name="title"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Enter trip title</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  type="text"
                  placeholder="Trip to Nepal with Friends"
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="description"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>
                  Enter trip description
                </FieldLabel>
                <Textarea
                  {...field}
                  id={field.name}
                  type="text"
                  placeholder="Trip to Nepal with Friends"
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <div className="grid grid-cols-2 gap-2">
            <Controller
              name="startDate"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Enter start date</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    type="date"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="endDate"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Enter end date</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    type="date"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Controller
              name="budget.total"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>
                    Enter budget of trip
                  </FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    type="number"
                    placeholder="20000"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="budget.spent"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>
                    Enter the spent amount
                  </FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    type="number"
                    placeholder="2000"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>

          <div className="flex items-center justify-between">
            <h2>Destinations</h2>
            <Button
              type="button"
              onClick={() => {
                append("");
              }}
            >
              Add Destination
            </Button>
          </div>

          {fields.map((item, index) => {
            return (
              <div className="flex items-end gap-2">
                <Controller
                  name={`destinations.${index}`}
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor={field.name}>
                        {" "}
                        Destination {index + 1}
                      </FieldLabel>
                      <Input
                        {...field}
                        id={field.name}
                        type="text"
                        placeholder="Kathmandu, Nepal"
                        aria-invalid={fieldState.invalid}
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => remove(index)}
                >
                  <X />
                </Button>
              </div>
            );
          })}
        </CardContent>

        <CardFooter className={"flex justify-center"}>
          <Button type="submit">Submit</Button>
        </CardFooter>
      </Card>
    </form>
  );
};

export default TripForm;
