type Course = {
    num: number;
    unlocks: Course[];
    requires: Course[];
}

function canFinish(numCourses: number, prerequisites: number[][]): boolean {
    const courses: Course[] = [];
    for (let i=0; i<numCourses; i++) {
        courses.push({
            num: i,
            unlocks: [],
            requires: [],
        });
    }

    for (let i=0; i<prerequisites.length; i++) {
        const prereq = prerequisites[i];
        courses[prereq[1]].unlocks.push(courses[prereq[0]]);
        courses[prereq[0]].requires.push(courses[prereq[1]]);
    }

    const noPrereqs: Course[] = [];
    for (let i=0; i<courses.length; i++) {
        if (courses[i].requires.length === 0) {
            noPrereqs.push(courses[i]);
        }
    }

    const queue: Course[] = [...noPrereqs];
    let head = 0;

    const completed = new Set<number>();

    while (head < queue.length) {
        const course = queue[head];
        completed.add(course.num);

        for (let i=0; i<course.unlocks.length; i++) {
            if (!completed.has(course.unlocks[i].num)) {
                const requirements = course.unlocks[i].requires;
                let requirementsSatisfied = true;
                for (let j=0; j<requirements.length; j++) {
                    if (!completed.has(requirements[j].num)) {
                        requirementsSatisfied = false;
                    }
                }
                if (requirementsSatisfied) {
                    queue.push(course.unlocks[i]);
                }
            }
        }

        head++;
    }

    return (completed.size === numCourses);
};
