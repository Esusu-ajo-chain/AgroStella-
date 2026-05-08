import React from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from "react-native";

export default function InvoiceScreen() {
  const [invoices] = React.useState([
    {
      id: "INV001",
      commodity: "Maize",
      amount: 1000,
      status: "Active",
      harvestDate: "2024-06-15",
    },
    {
      id: "INV002",
      commodity: "Cocoa",
      amount: 1500,
      status: "Delivered",
      harvestDate: "2024-07-20",
    },
  ]);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Invoices</Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search invoices..."
          placeholderTextColor="#999"
        />
      </View>

      <View style={styles.invoicesList}>
        {invoices.map((invoice) => (
          <View key={invoice.id} style={styles.invoiceCard}>
            <View style={styles.invoiceHeader}>
              <Text style={styles.invoiceId}>{invoice.id}</Text>
              <Text style={[styles.status, { color: invoice.status === "Active" ? "#22c55e" : "#3b82f6" }]}>
                {invoice.status}
              </Text>
            </View>

            <View style={styles.invoiceDetails}>
              <View>
                <Text style={styles.label}>Commodity</Text>
                <Text style={styles.value}>{invoice.commodity}</Text>
              </View>
              <View>
                <Text style={styles.label}>Amount (USDC)</Text>
                <Text style={styles.value}>${invoice.amount}</Text>
              </View>
              <View>
                <Text style={styles.label}>Expected Harvest</Text>
                <Text style={styles.value}>{invoice.harvestDate}</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.detailsButton}>
              <Text style={styles.detailsButtonText}>View Details</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.createButton}>
        <Text style={styles.createButtonText}>+ Create New Invoice</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0fdf4",
  },
  header: {
    backgroundColor: "#15803d",
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  searchInput: {
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderColor: "#ddd",
    borderWidth: 1,
  },
  invoicesList: {
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 20,
  },
  invoiceCard: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  invoiceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  invoiceId: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#15803d",
  },
  status: {
    fontSize: 12,
    fontWeight: "600",
  },
  invoiceDetails: {
    gap: 12,
    marginBottom: 12,
  },
  label: {
    fontSize: 12,
    color: "#999",
    marginBottom: 2,
  },
  value: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  detailsButton: {
    backgroundColor: "#e0f2fe",
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: "center",
  },
  detailsButtonText: {
    color: "#0369a1",
    fontWeight: "600",
    fontSize: 14,
  },
  createButton: {
    backgroundColor: "#22c55e",
    marginHorizontal: 16,
    marginBottom: 20,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  createButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
