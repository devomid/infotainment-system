import { Box, Typography } from "@mui/joy";
import { useState, useEffect } from "react";

import {
    DndContext,
    PointerSensor,
    useSensor,
    useSensors,
    closestCenter,
} from "@dnd-kit/core";

import {
    SortableContext,
    useSortable,
    arrayMove,
} from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";
import { horizontalListSortingStrategy } from "@dnd-kit/sortable";
import { restrictToHorizontalAxis } from "@dnd-kit/modifiers";
import { useNavigate } from "react-router-dom";
// import useDesktopStore from '../../store/useDesktopStore';
/* -------------------- CARD -------------------- */

function DesktopCard({ desktop, wiggle }) {
    const { attributes, listeners, setNodeRef, transform, transition } =
        useSortable({ id: String(desktop.id) });
    const Navigate = useNavigate();

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <Box
            onClick={() => Navigate(`/${desktop.path ?? ''}`)}
            ref={setNodeRef}
            {...attributes}
            {...listeners}
            style={style}
            sx={{
                height: 200,
                width: 300,
                flexShrink: 0,
                borderRadius: 20,
                bgcolor: "rgba(1,1,1,0.05)",
                border: "1px solid rgba(209, 213, 219, 0.7)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backdropFilter: "blur(4px) saturate(150%)",
                boxShadow: `-8px -8px 16px rgba(255,255,255,0.8), 8px  8px 16px rgba(0,0,0,0.15)`,
                userSelect: "none",
                touchAction: "none",
                "&:active": {
                    scale: "0.95",
                    filter: `drop-shadow(2px 4px 6px ${desktop.shadowColor})`
                },
            }}
        >
            {/* 👇 wiggle ONLY inside inner wrapper */}
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    animation: wiggle ? "wiggle 0.45s infinite" : "none",
                }}
            >
                <Box
                    component="img"
                    src={desktop.icon}
                    alt={desktop.title}
                    sx={{
                        width: 120,
                        mb: 3,
                        pointerEvents: "none",
                    }}
                />

                <Typography level="title-sm">
                    {desktop.title}
                </Typography>
            </Box>
        </Box>
    );
}

/* -------------------- MAIN -------------------- */

export default function DesktopSlider({ items, setOrder }) {
    const [wiggle, setWiggle] = useState(false);
    const [activeOrder, setActiveOrder] = useState(items);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                delay: 500,
                tolerance: 12,
            },
        })
    );

    function handleDragStart() {
        setWiggle(true);
    }

    function handleDragEnd(event) {
        const { active, over } = event;

        setWiggle(false);

        if (!over) return;

        const current = [...activeOrder];

        const activeId = Number(active.id);
        const overId = Number(over.id);

        const oldIndex = current.findIndex(i => Number(i.id) === activeId);
        const newIndex = current.findIndex(i => Number(i.id) === overId);

        if (oldIndex === -1 || newIndex === -1) return;

        const newOrder = arrayMove(current, oldIndex, newIndex);

        // 🔥 instant UI update (prevents snap back)
        setActiveOrder(newOrder);

        // persist to zustand
        const newIds = newOrder.map(i => String(i.id));
        setOrder(newIds);
    }

    useEffect(() => {
        setActiveOrder(items);
    }, [items]);

    return (
        <Box
            sx={{
                width: "100%",
                overflowX: "auto",
                overflowY: "hidden",
                overscrollBehavior: "contain",
                display: "flex",
                alignItems: "center",
                scrollbarWidth: "none",
                "&::-webkit-scrollbar": { display: "none" },
            }}
        >
            <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                modifiers={[restrictToHorizontalAxis]}
            >
                <SortableContext
                    items={activeOrder.map((i) => String(i.id))}
                    strategy={horizontalListSortingStrategy}
                >
                    <Box
                        sx={{
                            display: "flex",
                            gap: 2,
                            alignItems: "center",
                            width: "max-content",
                            paddingLeft: "50vw",
                            paddingRight: "50vw",
                            paddingBottom: 3,
                            paddingTop: 3,
                        }}
                    >
                        {activeOrder.map((desktop) => (
                            <DesktopCard
                                key={desktop.id}
                                desktop={desktop}
                                wiggle={wiggle}
                            />
                        ))}
                    </Box>
                </SortableContext>
            </DndContext>

            <style>
                {`
                   @keyframes wiggle {
  0%   { transform: rotate(0deg) translate(0px, 0px); }
  20%  { transform: rotate(2deg) translate(1px, -1px); }
  40%  { transform: rotate(-2.5deg) translate(-1px, 1px); }
  60%  { transform: rotate(2.5deg) translate(1px, 1px); }
  80%  { transform: rotate(-2deg) translate(-1px, -1px); }
  100% { transform: rotate(0deg) translate(0px, 0px); }
}
                `}
            </style>
        </Box>
    );
}
