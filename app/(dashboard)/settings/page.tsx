"use client";

import VehicleTypesComponent from "@/components/Dashboard/settings/VehicleTypes";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const SettingsPage = () => {
  return (
    <div className="space-y-6 p-4">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Settings</h2>
        <p className="text-muted-foreground">
          Manage your application settings and preferences.
        </p>
      </div>

      <Tabs defaultValue="vehicle-types" className="space-y-4">
        <TabsList>
          <TabsTrigger value="vehicle-types">Vehicle Types</TabsTrigger>
        </TabsList>
        <TabsList>
          <TabsTrigger value="vehicle-fares">Vehicle Fares</TabsTrigger>
        </TabsList>

        <TabsContent value="vehicle-types" className="space-y-4">
          <div>
            <h3 className="text-lg font-medium">Vehicle Types</h3>
            <p className="text-sm text-muted-foreground">
              Manage your vehicle types, pricing, and availability.
            </p>
          </div>

          <VehicleTypesComponent />
        </TabsContent>

        <TabsContent value="vehicle-fares" className="space-y-4">
          <div>
            <h3 className="text-lg font-medium">Vehicle Fares</h3>
            <p className="text-sm text-muted-foreground">
              Manage your vehicle fares and pricing.
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SettingsPage;
