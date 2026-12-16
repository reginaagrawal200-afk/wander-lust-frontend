import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/axios";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Checkbox } from "../../components/ui/checkbox";
import { SquarePen, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "../../components/ui/label";
import { Input } from "../../components/ui/input";
import { toast } from "../../components/ui/toast";

const BaggageDetails = () => {
  const { id } = useParams();

  const [baggages, setBaggages] = useState([]);
  const [dependancy, setDependency] = useState(0);

  useEffect(() => {
    const fetchBaggages = async () => {
      try {
        const response = await api.get(`/${id}/baggages`);
        setBaggages(response.data);
      } catch (error) {
        toast.add({
          title: "Error while fetching baggages",
          status: "error",
        });
        console.log(error);
      }
    };

    fetchBaggages();
  }, [dependancy]);

  const addBaggage = async () => {
    const name = document.getElementById("baggageInput");

    try {
      const response = await api.post(`/${id}/baggages`, { name: name.value });

      if (response.status === 201) {
        toast.add({
          title: "Baggage added successfully!!",
          status: "success",
        });
        name.value = "";
        setDependency(dependancy + 1);
      } else {
        toast.add({
          title: "Error while adding baggage",
          status: "error",
        });
      }
    } catch (error) {
      toast.add({
        title: "Error while adding baggage",
        status: "error",
      });
      console.log(error);
    }
  };

  const onDelete = async (baggageId) => {
    try {
      const response = await api.delete(`/${id}/baggages/${baggageId}`);

      if (response.status === 200) {
        toast.add({
          title: "Baggage deleted successfully!!",
          status: "success",
        });
        setDependency(dependancy + 1);
      } else {
        toast.add({
          title: "Error while deleting baggage",
          status: "error",
        });
      }
    } catch (error) {
      toast.add({
        title: "Error while deleting baggage",
        status: "error",
      });
      console.log(error);
    }
  };

  const onCheck = async (baggageId, completed) => {
    try {
      const response = await api.patch(`/${id}/baggages/${baggageId}`, {
        completed: !completed,
      });

      if (response.status === 200) {
        toast.add({
          title: "Baggage packed successfully!!",
          status: "success",
        });
        setDependency(dependancy + 1);
      } else {
        toast.add({
          title: "Error while packed baggage",
          status: "error",
        });
      }
    } catch (error) {
      toast.add({
        title: "Error while packed baggage",
        status: "error",
      });
      console.log(error);
    }
  };

  return (
    <div className="px-20 py-24">
      <Card>
        <CardHeader className="border-b">
          <CardTitle>See Baggages for this trip</CardTitle>
          <CardDescription>View and manage baggages.</CardDescription>
          <CardAction>
            <Dialog>
              <DialogTrigger>
                <Button>Add Baggage</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Baggage</DialogTitle>
                  <DialogDescription>
                    Provide the name of item you want to pack for this trip.
                  </DialogDescription>
                </DialogHeader>

                <div>
                  <Label htmlFor="baggageInput" className="mb-2">
                    Name of item
                  </Label>
                  <Input type="text" placeholder="medicine" id="baggageInput" />
                </div>

                <Button onClick={addBaggage} className="w-full">
                  Submit
                </Button>
              </DialogContent>
            </Dialog>
          </CardAction>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-3 gap-6">
            {baggages.length == 0 ? (
              <div className="text-xl font-semibold">
                No baggages to show, create one first.
              </div>
            ) : (
              baggages.map((item) => {
                return (
                  <div
                    className={`border rounded p-4 flex items-center justify-between ${item.completed ? "bg-green-100" : "bg-red-100"}`}
                  >
                    <div className="flex items-center gap-2">
                      <Checkbox
                        onCheckedChange={() => {
                          onCheck(item._id, item.completed);
                        }}
                        checked={item.completed}
                        className="bg-white"
                      />
                      <p className="text-lg font-medium">{item.name} </p>
                    </div>

                    <div className="space-x-1">
                      <Button variant="outline" size="icon">
                        {" "}
                        <SquarePen />{" "}
                      </Button>

                      <Button
                        onClick={() => {
                          onDelete(item._id);
                        }}
                        variant="outline"
                        size="icon"
                      >
                        <Trash2 className="text-red-700" />
                      </Button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </CardContent>
        <CardFooter>
          <p>Total Baggages: {baggages.length} </p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default BaggageDetails;
