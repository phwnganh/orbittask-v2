import TaskColumnHeader from "@/features/task-board/components/uis/task-column/TaskColumnHeader.tsx";
import TaskColumnList from "@/features/task-board/components/uis/task-column/TaskColumnList.tsx";
import AddTaskButton from "@/features/task-board/components/uis/add-task-btn/AddTaskButton.tsx";
import type {Task} from "@/features/task/types/task.type.ts";
import {useViewTasks} from "@/features/task/hooks/useViewTasks.ts";
import {useTaskBoardStore} from "@/features/task-board/stores/task-board.store.ts";
import {useDroppable} from "@dnd-kit/core";

type TaskColumnProps = {
    status: Task["status"];
    projectId?: string;
}
const TaskColumn = ({status, projectId}: TaskColumnProps) => {
    const sort = useTaskBoardStore(state => state.sorts[status])
    const {data: tasks, isLoading} = useViewTasks({project_id: projectId, status: status, sort_by: sort})
    const {setNodeRef, isOver} = useDroppable({id: status})
    return (
        <div className={"flex scrollbar-custom flex-col flex-none gap-4 w-full overflow-visible bg-bg-secondary/80 border border-border-primary shadow-[0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur-md rounded-lg p-4 md:h-full md:min-h-0 md:w-88 md:max-w-none md:shrink-0 md:overflow-hidden"}>
            <TaskColumnHeader status={status} tasks={tasks}/>
            <div ref={setNodeRef} className={`md:flex-1 md:overflow-y-auto md:min-h-0 scrollbar-custom duration-200 ${
                isOver ? "bg-bg-tertiary/60 rounded-lg" : ""
            }`}>
                <TaskColumnList tasks={tasks} isLoading={isLoading}/>
            </div>
            <AddTaskButton status={status}/>
        </div>
    );
};

export default TaskColumn;