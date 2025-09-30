import { Container, Box, CircularProgress, Dialog, DialogTitle, DialogContent } from '@mui/material';
import React, { useMemo, useState, useEffect, useCallback } from 'react';
import { DndContext, closestCorners } from '@dnd-kit/core';
import { useIncidences } from '../hooks/useIncidences';
import Column from '../components/Column.jsx';
import CreateIncidenceForm from '../components/CreateIncidenceForm.jsx';
import IncidenceDetailsModal from '../components/IncidenceDetailsModal.jsx';
import { useDebounce } from '../hooks/useDebounce';
import FilterBar from '../components/FilterBar.jsx';

const columnTitles = {
    open: 'Abierto',
    in_progress: 'En Progreso',
    closed: 'Cerrado',
}
const DashboardPage = () => {
    const { incidences, loading, fetchIncidences, updateIncidenceStatus, createIncidence, deleteIncidence, updateIncidence } = useIncidences();
    const [filters, setFilters] = useState({
        search: '',
        status: '',
        priority: '',
    });

    const [isModalOpen, setIsModalOpen] = useState(false);

    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);

    const debouncedSearchTerm = useDebounce(filters.search, 500);

    const handleFilterChange = useCallback((newFilterValue) => {
        setFilters(prevFilters => ({
            ...prevFilters,
            ...newFilterValue,
        }));
    }, []);

    useEffect(() => {
        const apiFilters = {
            ...filters,
            search: debouncedSearchTerm,
        };
        fetchIncidences(apiFilters);
    }, [debouncedSearchTerm, filters.status, filters.priority, fetchIncidences]);


    const handleOpenDetails = (task) => {
        setSelectedTask(task);
        setIsDetailsModalOpen(true);
    };

    const handleCloseDetails = () => {
        setIsDetailsModalOpen(false);
    };
    const columns = useMemo(() => {
        const grouped = { open: [], in_progress: [], closed: [] };
        incidences.forEach(inc => {
            if (grouped[inc.status]) {
                grouped[inc.status].push(inc);
            }
        });
        return grouped;
    }, [incidences]);

    const handleDragEnd = (event) => {
        const { active, over } = event;
        if (!over || active.id === over.id) {
            return;
        }

        const activeId = active.id;
        const newStatus = over.id;

        updateIncidenceStatus(activeId, newStatus);
    };

    const handleCreateIncidence = async (formData) => {
        try {
            await createIncidence(formData);
            setIsModalOpen(false);
        } catch (error) {
            console.error("No se pudo crear la incidencia", error);
        }
    };

    const handleUpdate = async (id) => {
        try {
            updateIncidence(id)

        } catch (error) {

        }
    }

    const handleOnDelete = async (id) => {
        try {
            await deleteIncidence(id);
        } catch (error) {
            console.error("No se pudo crear la incidencia", error);
        }
    }


    return (
        <>
            <Container maxWidth="xl" sx={{ mt: 4 }}>
                <FilterBar filters={filters} onFilterChange={handleFilterChange} />


                {loading && <CircularProgress sx={{ position: 'absolute', top: '50%', left: '50%' }} />}


                <DndContext collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
                    <Box sx={{ display: 'flex', justifyContent: 'center', p: 2, overflowX: 'auto' }}>
                        {Object.keys(columns).map(columnId => (
                            <Column
                                key={columnId}
                                id={columnId}
                                title={columnTitles[columnId]}
                                tasks={columns[columnId]}
                                onAddTask={() => {
                                    console.log('Botón "Añadir Tarea" fue presionado.');
                                    setIsModalOpen(true);
                                }}
                                onDelete={handleOnDelete}
                                onCardClick={handleOpenDetails}
                            />
                        ))}
                    </Box>
                </DndContext>
                <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} maxWidth="sm" fullWidth>
                    <DialogTitle sx={{ fontWeight: 'bold' }}>Crear Nueva Incidencia</DialogTitle>
                    <DialogContent>
                        <CreateIncidenceForm
                            onSubmit={handleCreateIncidence}
                            onCancel={() => setIsModalOpen(false)}
                        />
                    </DialogContent>
                </Dialog>
                <IncidenceDetailsModal
                    task={selectedTask}
                    open={isDetailsModalOpen}
                    onClose={handleCloseDetails}
                    onUpdate={updateIncidence}
                />
            </Container>
        </>
    );
};

export default DashboardPage;