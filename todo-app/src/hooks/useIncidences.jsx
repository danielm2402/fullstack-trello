import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
});

export const useIncidences = () => {
    const { user } = useAuth();
    const [incidences, setIncidences] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchIncidences = useCallback(async (filters = {}) => {
        if (!user?.token) return;
        setLoading(true);

        const params = new URLSearchParams({ page: 1, limit: 50 });
        if (filters.search) params.append('search', filters.search);
        if (filters.status) params.append('status', filters.status);
        if (filters.priority) params.append('priority', filters.priority);

        try {
            const response = await apiClient.get(`/incidences?${params.toString()}`, {
                headers: { Authorization: `Bearer ${user.token}` },
            });
            setIncidences(response.data.data || response.data);
        } catch (error) {
            console.error("Error fetching incidences:", error);
            setIncidences([]);
        } finally {
            setLoading(false);
        }
    }, [user?.token]);

    useEffect(() => {
        fetchIncidences();
    }, [fetchIncidences]);

    const createIncidence = async (newIncidenceData) => {
        try {
            const response = await apiClient.post('/incidences', newIncidenceData, {
                headers: { Authorization: `Bearer ${user.token}` },
            });
            setIncidences(prev => [...prev, response.data]);
        } catch (error) {
            console.error("Error creating incidence:", error);
            throw error;
        }
    };

    const updateIncidenceStatus = async (incidenceId, newStatus) => {

        const originalIncidences = [...incidences];
        const updatedIncidences = incidences.map(inc =>
            inc.id === incidenceId ? { ...inc, status: newStatus } : inc
        );
        setIncidences(updatedIncidences);

        try {

            await apiClient.put(`/incidences/${incidenceId}`, { status: newStatus }, {
                headers: { Authorization: `Bearer ${user.token}` },
            });
        } catch (error) {
            console.error("Error updating incidence status:", error);

            setIncidences(originalIncidences);
        }
    };

    const updateIncidence = async (incidenceId, updatedData) => {
        const originalIncidences = [...incidences];
        setIncidences(prev => prev.map(inc =>
            inc.id === incidenceId ? { ...inc, ...updatedData, updatedAt: new Date().toISOString() } : inc
        ));

        try {
            await apiClient.put(`/incidences/${incidenceId}`, updatedData, {
                headers: { Authorization: `Bearer ${user.token}` },
            });
        } catch (error) {
            console.error("Error updating incidence:", error);
            setIncidences(originalIncidences);
            throw error;
        }
    };

    const deleteIncidence = async (incidenceId) => {
        const originalIncidences = [...incidences];
        setIncidences(prev => prev.filter(inc => inc.id !== incidenceId));

        try {
            await apiClient.delete(`/incidences/${incidenceId}`, {
                headers: { Authorization: `Bearer ${user.token}` },
            });
        } catch (error) {
            console.error("Error deleting incidence:", error);
            setIncidences(originalIncidences);
        }
    };

    return { incidences, loading, fetchIncidences, createIncidence, updateIncidenceStatus, deleteIncidence, updateIncidence };
};