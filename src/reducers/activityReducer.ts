import type { Activity } from '../types/index';

// Type describes what is going to happen in this reducer
export type ActivityActions = {
    type:'save-activity',
    payload: {newActivity : Activity}
}

type ActivityState = {
    activities : Activity[]
}

export const initialState : ActivityState = {
    activities: []
}

export const activityReducer = (
    // Parameters
    state : ActivityState = initialState,
    action: ActivityActions
) => {
    if (action.type === 'save-activity') {
        // This code manage the logic to update the state
        return {
            ...state,
            activities: [...state.activities,action.payload.newActivity]
        }
    }
    return state
}
