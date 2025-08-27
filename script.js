const assignments = [
    { score: 100, pointsPossible: 100 },
    { score: 100, pointsPossible: 100 },
    { score: 100, pointsPossible: 100 },
    { score: 25, pointsPossible: 25 },
    { score: 10, pointsPossible: 10 },
    { score: null, pointsPossible: 200 }, // Not graded yet
];

const calcWeight = (pointsPossible) => pointsPossible / 850;
const isGraded = (score) => score !== null;
const calcWeightedScore = (score, pointsPossible) => (score / pointsPossible) * calcWeight(pointsPossible);

const calcCurrentGrade = (assignments) => {
    let totalWeight = 0;
    let totalWeightedScore = 0;

    assignments.forEach(a => {
        if (isGraded(a.score)) {
            totalWeight += calcWeight(a.pointsPossible);
            totalWeightedScore += calcWeightedScore(a.score, a.pointsPossible);
        }
    });

    return totalWeight === 0 ? 0 : (totalWeightedScore / totalWeight) * 100;
};

const calcProgress = (assignments) => {
    return assignments.reduce((acc, a) => isGraded(a.score) ? acc + calcWeight(a.pointsPossible) : acc, 0) * 100;
};

const progress = calcProgress(assignments).toFixed(2);
const grade = calcCurrentGrade(assignments).toFixed(2);

document.getElementById('progressBar').style.width = progress + '%';
document.getElementById('progressLabel').innerText = `Progress: ${progress}%`;

document.getElementById('output').innerHTML = `<p>Current Grade: ${grade}%</p>`;
